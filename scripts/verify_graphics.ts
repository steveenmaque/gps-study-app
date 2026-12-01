import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

interface GraphicsReport {
  svgFilesChecked: number;
  pngFilesChecked: number;
  totalPixelBytes: number;
  errors: string[];
}

function readPngDimensions(buffer: Buffer): { width: number; height: number } | null {
  const sig = '89504e470d0a1a0a';
  if (buffer.subarray(0, 8).toString('hex') !== sig) return null;
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  return { width, height };
}

export function runGraphicsAudit(): GraphicsReport {
  const errors: string[] = [];

  // 1. Audit all SVG diagram components
  const diagramsDir = path.resolve('src/components/diagrams');
  const svgComponents = fs
    .readdirSync(diagramsDir)
    .filter((f) => f.endsWith('Svg.tsx'));

  for (const file of svgComponents) {
    const content = fs.readFileSync(path.join(diagramsDir, file), 'utf8');
    const viewBoxMatch = content.match(/viewBox=["']0\s+0\s+(\d+)\s+(\d+)["']/);
    if (!viewBoxMatch) {
      errors.push(`${file}: falta atributo viewBox="0 0 W H".`);
      continue;
    }
    const vbW = Number(viewBoxMatch[1]);
    const vbH = Number(viewBoxMatch[2]);

    if (!/role=["']img["']/.test(content) || !/aria-label=/.test(content)) {
      errors.push(`${file}: falta role="img" o aria-label para accesibilidad.`);
    }

    if (/#ffffff\b|#fff\b|background:\s*white/i.test(content)) {
      errors.push(`${file}: contiene color blanco puro (#fff) incompatible con modo oscuro.`);
    }

    // Check hardcoded rect bounds (x + width <= vbW and y + height <= vbH)
    const rectRegex = /<rect[^>]*\bx=["'](\d+)["'][^>]*\by=["'](\d+)["'][^>]*\bwidth=["'](\d+)["'][^>]*\bheight=["'](\d+)["']/g;
    let m: RegExpExecArray | null;
    while ((m = rectRegex.exec(content)) !== null) {
      const x = Number(m[1]);
      const y = Number(m[2]);
      const w = Number(m[3]);
      const h = Number(m[4]);
      if (x + w > vbW || y + h > vbH) {
        errors.push(
          `${file}: <rect> (${x},${y},${w},${h}) excede viewBox (${vbW}x${vbH}).`,
        );
      }
    }
  }

  // 2. Audit all pixel-art PNG assets
  const pixelDir = path.resolve('src/assets/pixel');
  const pngFiles = fs.readdirSync(pixelDir).filter((f) => f.endsWith('.png'));
  let totalPixelBytes = 0;

  for (const file of pngFiles) {
    const fullPath = path.join(pixelDir, file);
    const buf = fs.readFileSync(fullPath);
    totalPixelBytes += buf.length;
    const dims = readPngDimensions(buf);
    if (!dims) {
      errors.push(`${file}: encabezado PNG inválido.`);
      continue;
    }
    if (file.startsWith('bg-') && (dims.width !== 320 || dims.height !== 180)) {
      errors.push(`${file}: dimensión esperada 320x180, encontrada ${dims.width}x${dims.height}.`);
    }
    if (file.startsWith('pm-') && (dims.width !== 64 || dims.height !== 64)) {
      errors.push(`${file}: dimensión esperada 64x64, encontrada ${dims.width}x${dims.height}.`);
    }
  }

  if (totalPixelBytes > 1.5 * 1024 * 1024) {
    errors.push(`Peso total de pixel art (${totalPixelBytes} bytes) excede 1.5 MB.`);
  }

  return {
    svgFilesChecked: svgComponents.length,
    pngFilesChecked: pngFiles.length,
    totalPixelBytes,
    errors,
  };
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isCli) {
  const report = runGraphicsAudit();
  console.log('=== Verificación de Gráficos (SVGs + Pixel Art) ===');
  console.log(JSON.stringify(report, null, 2));
  if (report.errors.length > 0) {
    report.errors.forEach((e) => console.error(`✖ ${e}`));
    process.exit(1);
  }
  console.log(
    `✔ ${report.svgFilesChecked} SVGs y ${report.pngFilesChecked} PNGs verificados sin errores.`,
  );
}
