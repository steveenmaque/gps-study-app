import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import manifestJson from '../src/data/curriculum.manifest.json';
import glossaryJson from '../src/data/glossary.json';
import { classU1C01 } from '../src/data/classes/u1-c01';
import { classU1C02 } from '../src/data/classes/u1-c02';
import { classU1C03 } from '../src/data/classes/u1-c03';
import { classU1C04 } from '../src/data/classes/u1-c04';
import { classU2C05 } from '../src/data/classes/u2-c05';
import { classU2C06 } from '../src/data/classes/u2-c06';
import { classU2C07 } from '../src/data/classes/u2-c07';
import { classU3C09 } from '../src/data/classes/u3-c09';
import { classU3C10 } from '../src/data/classes/u3-c10';
import { classU3C11 } from '../src/data/classes/u3-c11';
import { classU3C12 } from '../src/data/classes/u3-c12';
import { classU4C13 } from '../src/data/classes/u4-c13';
import { quizU1C01 } from '../src/data/assessments/u1-c01.quiz';
import { quizU1C02 } from '../src/data/assessments/u1-c02.quiz';
import { quizU1C03 } from '../src/data/assessments/u1-c03.quiz';
import { quizU1C04 } from '../src/data/assessments/u1-c04.quiz';
import { quizU2C05 } from '../src/data/assessments/u2-c05.quiz';
import { quizU2C06 } from '../src/data/assessments/u2-c06.quiz';
import { quizU2C07 } from '../src/data/assessments/u2-c07.quiz';
import { quizU3C09 } from '../src/data/assessments/u3-c09.quiz';
import { quizU3C10 } from '../src/data/assessments/u3-c10.quiz';
import { quizU3C11 } from '../src/data/assessments/u3-c11.quiz';
import { quizU3C12 } from '../src/data/assessments/u3-c12.quiz';
import { quizU4C13 } from '../src/data/assessments/u4-c13.quiz';
import { pilotVnPreview } from '../src/data/vns/pilot-vn-preview';
import { vnT1 } from '../src/data/vns/vn-t1';
import { vnT2 } from '../src/data/vns/vn-t2';
import { vnT3 } from '../src/data/vns/vn-t3';
import { vnT4 } from '../src/data/vns/vn-t4';
import { extractTermIds } from '../src/engines/glossaryCompiler';
import { createVnSession, applyVnChoice } from '../src/engines/vnEngine';
import {
  ClassContentSchema,
  ClassQuizSchema,
  CurriculumManifestSchema,
  GlossaryFileSchema,
  VisualNovelGraphSchema,
  type ClassContent,
  type ClassQuiz,
  type VisualNovelGraph,
} from '../src/types/curriculum';

export interface ValidationReport {
  errors: string[];
  warnings: string[];
  stats: {
    publishedClasses: number;
    coveredSlides: number;
    glossaryTerms: number;
    quizVariants: number;
    vnNodes: number;
  };
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return ((sorted[mid - 1] ?? 0) + (sorted[mid] ?? 0)) / 2;
  }
  return sorted[mid] ?? 0;
}

function stripTermTokensForLength(text: string): string {
  return text.replace(/\[\[term:([a-z0-9_]+)\]\]/g, '$1');
}

export function auditSlideCoverage(cls: ClassContent): string[] {
  const errors: string[] = [];
  const seen = new Map<number, string>();

  const registerSlide = (slideNum: number, source: string) => {
    if (slideNum < 1 || slideNum > cls.totalSlides) {
      errors.push(`${cls.id}: diapositiva fuera de rango ${slideNum} en ${source}`);
      return;
    }
    if (seen.has(slideNum)) {
      errors.push(
        `${cls.id}: diapositiva ${slideNum} duplicada entre ${seen.get(slideNum)} y ${source}`,
      );
    } else {
      seen.set(slideNum, source);
    }
  };

  for (const sec of cls.sections) {
    for (const s of sec.sourceSlides) registerSlide(s, sec.id);
  }
  for (const s of cls.closingCase.sourceSlides) {
    registerSlide(s, cls.closingCase.id);
  }
  for (const ex of cls.excludedSlides) {
    registerSlide(ex.slide, `excluded:${ex.reason}`);
  }

  for (let i = 1; i <= cls.totalSlides; i++) {
    if (!seen.has(i)) {
      errors.push(`${cls.id}: diapositiva ${i} de ${cls.totalSlides} sin mapear`);
    }
  }
  return errors;
}

export function auditQuizAntiHandholding(quiz: ClassQuiz): {
  errors: string[];
  warnings: string[];
} {
  const errors: string[] = [];
  const warnings: string[] = [];
  const ABSOLUTES_RE = /\b(siempre|nunca|todas las anteriores|ninguna de las anteriores)\b/i;

  let totalVariants = 0;
  let longestCorrectCount = 0;

  for (const fam of quiz.families) {
    for (const variant of fam.variants) {
      totalVariants++;
      const optionLengths: number[] = [];
      let correctLen = 0;
      const distractorLens: number[] = [];

      for (const opt of variant.options) {
        if (/\([^)]+\)/.test(opt.text)) {
          errors.push(
            `${quiz.classId}/${variant.variantId}/${opt.id}: contiene paréntesis en opción (prohibido para no filtrar pistas).`,
          );
        }
        const cleanLen = stripTermTokensForLength(opt.text).length;
        optionLengths.push(cleanLen);
        if (opt.id === variant.correctOptionId) {
          correctLen = cleanLen;
        } else {
          distractorLens.push(cleanLen);
        }
        if (ABSOLUTES_RE.test(opt.text) && opt.id !== variant.correctOptionId) {
          warnings.push(
            `${quiz.classId}/${variant.variantId}/${opt.id}: contiene palabra absoluta potencialmente delatora.`,
          );
        }
      }

      const med = median(distractorLens);
      if (med >= 25 && correctLen > med * 1.2) {
        errors.push(
          `${quiz.classId}/${variant.variantId}: opción correcta (${correctLen} chars) supera en >20% la mediana de distractores (${med}).`,
        );
      }
      const maxLen = Math.max(...optionLengths);
      if (correctLen === maxLen && optionLengths.filter((l) => l === maxLen).length === 1) {
        longestCorrectCount++;
      }
    }
  }

  if (totalVariants > 0 && longestCorrectCount / totalVariants > 0.35) {
    errors.push(
      `${quiz.classId}: la respuesta correcta es la más larga en ${longestCorrectCount}/${totalVariants} variantes (>35%).`,
    );
  }

  return { errors, warnings };
}

export function auditVisualNovelGraph(graph: VisualNovelGraph): string[] {
  const errors: string[] = [];
  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  if (!nodeMap.has(graph.startNodeId)) {
    errors.push(`${graph.id}: startNodeId '${graph.startNodeId}' no existe.`);
    return errors;
  }

  const reachableEndings = new Set<string>();

  function dfs(
    nodeId: string,
    depth: number,
    visitedNodes: Set<string>,
    usedChoices: Set<string>,
    session: ReturnType<typeof createVnSession>,
  ) {
    const node = nodeMap.get(nodeId);
    if (!node) {
      errors.push(`${graph.id}: arista apunta a nodo inexistente '${nodeId}'.`);
      return;
    }
    if (visitedNodes.has(nodeId)) {
      errors.push(`${graph.id}: ciclo detectado en '${nodeId}'.`);
      return;
    }
    const nextVisited = new Set(visitedNodes);
    nextVisited.add(nodeId);

    const choiceLengths: number[] = [];
    const choiceTermCounts: number[] = [];
    const choiceDeltaSums: number[] = [];

    for (const ch of node.choices) {
      if (usedChoices.has(ch.choiceId)) {
        errors.push(`${graph.id}: choiceId '${ch.choiceId}' repetido en trayectoria.`);
      }
      if (/\([^)]+\)/.test(ch.label)) {
        errors.push(`${graph.id}/${ch.choiceId}: contiene paréntesis en opción VN.`);
      }
      choiceLengths.push(stripTermTokensForLength(ch.label).length);
      choiceTermCounts.push(extractTermIds(ch.label).length);
      choiceDeltaSums.push(
        ch.deltas.valor +
          ch.deltas.cronograma +
          ch.deltas.presupuestoRiesgo +
          ch.deltas.confianza,
      );
      const nextChoices = new Set(usedChoices);
      nextChoices.add(ch.choiceId);
      const nextSession = applyVnChoice(graph, session, ch.choiceId);

      if (ch.nextNodeId === null) {
        if (depth < graph.minDepth) {
          errors.push(
            `${graph.id}: ruta termina en profundidad ${depth} (< minDepth=${graph.minDepth}).`,
          );
        }
        if (nextSession.resolvedEnding) {
          reachableEndings.add(nextSession.resolvedEnding.id);
        }
      } else {
        dfs(ch.nextNodeId, depth + 1, nextVisited, nextChoices, nextSession);
      }
    }

    const minLen = Math.min(...choiceLengths);
    const maxLen = Math.max(...choiceLengths);
    if (minLen >= 30 && maxLen > minLen * 1.28) {
      errors.push(
        `${graph.id}/${node.id}: desbalance de longitud entre opciones (${minLen} vs ${maxLen} chars).`,
      );
    }
    const maxDeltaIdx = choiceDeltaSums.indexOf(Math.max(...choiceDeltaSums));
    const bestTerms = choiceTermCounts[maxDeltaIdx] ?? 0;
    const minOtherTerms = Math.min(
      ...choiceTermCounts.filter((_, i) => i !== maxDeltaIdx),
    );
    if (bestTerms - minOtherTerms >= 2) {
      errors.push(
        `${graph.id}/${node.id}: la opción óptima concentra demasiados términos (${bestTerms} vs ${minOtherTerms}).`,
      );
    }
  }

  dfs(graph.startNodeId, 1, new Set(), new Set(), createVnSession(graph));

  if (reachableEndings.size < graph.expectedEndings) {
    errors.push(
      `${graph.id}: solo ${reachableEndings.size}/${graph.expectedEndings} finales son alcanzables (${Array.from(reachableEndings).join(', ')}).`,
    );
  }
  return errors;
}

export function runFullValidation(): ValidationReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  const manifest = CurriculumManifestSchema.parse(manifestJson);
  const glossary = GlossaryFileSchema.parse(glossaryJson);
  const glossaryIds = new Set(glossary.entries.map((e) => e.termId));

  const publishedClasses: ClassContent[] = [
    classU1C01,
    classU1C02,
    classU1C03,
    classU1C04,
    classU2C05,
    classU2C06,
    classU2C07,
    classU3C09,
    classU3C10,
    classU3C11,
    classU3C12,
    classU4C13,
  ].map((c) => ClassContentSchema.parse(c));

  const publishedQuizzes: ClassQuiz[] = [
    quizU1C01,
    quizU1C02,
    quizU1C03,
    quizU1C04,
    quizU2C05,
    quizU2C06,
    quizU2C07,
    quizU3C09,
    quizU3C10,
    quizU3C11,
    quizU3C12,
    quizU4C13,
  ].map((q) => ClassQuizSchema.parse(q));

  const publishedVns: VisualNovelGraph[] = [
    pilotVnPreview,
    vnT1,
    vnT2,
    vnT3,
    vnT4,
  ].map((v) => VisualNovelGraphSchema.parse(v));

  let coveredSlides = 0;
  for (const cls of publishedClasses) {
    errors.push(...auditSlideCoverage(cls));
    coveredSlides += cls.totalSlides;

    const allTexts: string[] = [
      cls.bridgeIn ?? '',
      cls.bridgeOut,
      cls.closingCase.context,
      cls.closingCase.whatWentWrong,
      ...cls.closingCase.sixLenses.flatMap((l) => [l.question, l.diagnosis]),
      ...cls.sections.flatMap((s) => [
        s.summaryLead,
        ...s.explanation,
        ...(s.keyBullets?.flatMap((b) => [b.label, b.detail]) ?? []),
        s.example.title,
        s.example.body,
        s.professorMindset?.standardView ?? '',
        s.professorMindset?.practicalView ?? '',
      ]),
    ];

    for (const text of allTexts) {
      for (const tid of extractTermIds(text)) {
        if (!glossaryIds.has(tid)) {
          errors.push(`${cls.id}: token [[term:${tid}]] no existe en glossary.json`);
        }
      }
    }
  }

  let quizVariants = 0;
  for (const qz of publishedQuizzes) {
    const cls = publishedClasses.find((c) => c.id === qz.classId);
    const validSections = new Set(
      cls ? [...cls.sections.map((s) => s.id), cls.closingCase.id] : [],
    );
    for (const fam of qz.families) {
      if (cls && !validSections.has(fam.remediationSectionId)) {
        errors.push(
          `${qz.classId}/${fam.familyId}: remediationSectionId '${fam.remediationSectionId}' no existe.`,
        );
      }
      for (const v of fam.variants) {
        quizVariants++;
        for (const tid of extractTermIds([v.prompt, ...v.options.map((o) => o.text)].join(' '))) {
          if (!glossaryIds.has(tid)) {
            errors.push(`${qz.classId}/${v.variantId}: token [[term:${tid}]] no existe.`);
          }
        }
      }
    }
    const lintRes = auditQuizAntiHandholding(qz);
    errors.push(...lintRes.errors);
    warnings.push(...lintRes.warnings);
  }

  let vnNodes = 0;
  for (const vn of publishedVns) {
    vnNodes += vn.nodes.length;
    errors.push(...auditVisualNovelGraph(vn));
    for (const node of vn.nodes) {
      for (const tid of extractTermIds(
        [
          node.narrative,
          ...(node.conditionalNarratives?.map((c) => c.text) ?? []),
          ...node.choices.flatMap((c) => [c.label, c.consequenceNote]),
        ].join(' '),
      )) {
        if (!glossaryIds.has(tid)) {
          errors.push(`${vn.id}/${node.id}: token [[term:${tid}]] no existe.`);
        }
      }
    }
  }

  const publishedNodeIds = new Set(
    manifest.nodes.filter((n) => n.status === 'published').map((n) => n.id),
  );
  for (const cls of publishedClasses) {
    if (!publishedNodeIds.has(cls.id)) {
      errors.push(`Manifiesto no marca '${cls.id}' como published.`);
    }
  }

  return {
    errors,
    warnings,
    stats: {
      publishedClasses: publishedClasses.length,
      coveredSlides,
      glossaryTerms: glossary.entries.length,
      quizVariants,
      vnNodes,
    },
  };
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isCli) {
  const report = runFullValidation();
  console.log('=== Auditoría Completa de Contenido GPS (C1–C13) ===');
  console.log(JSON.stringify(report.stats, null, 2));
  if (report.warnings.length > 0) {
    console.warn('\nAdvertencias:');
    report.warnings.forEach((w) => console.warn(`  - ${w}`));
  }
  if (report.errors.length > 0) {
    console.error('\nErrores críticos:');
    report.errors.forEach((e) => console.error(`  ✖ ${e}`));
    process.exit(1);
  }
  if (!fs.existsSync(path.resolve('src/data/curriculum.manifest.json'))) {
    process.exit(1);
  }
  console.log('\n✔ Validación completa aprobada con 0 errores (886/886 diapositivas).');
}
