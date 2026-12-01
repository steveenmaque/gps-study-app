import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || 'Error inesperado de renderizado.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('GPS App ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0F172A] text-[#E2E8F0] flex items-center justify-center p-4">
          <div className="max-w-md w-full rounded-2xl border border-rose-700/60 bg-slate-900 p-5 space-y-3">
            <h1 className="text-lg font-bold text-rose-300">Se detuvo la vista por un error</h1>
            <p className="text-sm text-slate-300">{this.state.message}</p>
            <button
              type="button"
              onClick={() => {
                window.location.hash = '#/';
                window.location.reload();
              }}
              className="w-full min-h-[44px] rounded-xl bg-sky-500 px-4 text-sm font-bold text-slate-950"
            >
              Volver al inicio
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
