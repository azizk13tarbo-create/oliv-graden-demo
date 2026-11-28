import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F8F5ED] px-6 py-16 text-[#242424]">
          <div className="w-full max-w-lg rounded border border-[#E6DEC8] bg-white p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#123D32] text-[#C6A15B]">
              <AlertTriangle className="h-7 w-7" aria-hidden="true" />
            </div>
            <h1 className="mt-5 font-serif text-2xl font-semibold text-[#123D32]">
              Something went wrong
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[#242424]/80">
              We hit a temporary issue loading this view. Please refresh or try again below.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#123D32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0C2B23]"
              >
                <RotateCcw className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
                <span>Try Again</span>
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-[44px] items-center rounded border border-[#E6DEC8] bg-[#F8F5ED] px-5 py-2.5 text-sm font-semibold text-[#123D32] transition-colors hover:border-[#C6A15B]"
              >
                Reload Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
