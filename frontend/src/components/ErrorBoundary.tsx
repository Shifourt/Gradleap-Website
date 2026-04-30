import React, { Component, ErrorInfo, ReactNode } from "react";
import { RefreshCcw, Home, AlertCircle } from "lucide-react";
import PremiumButton from "./common/PremiumButton";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("🔥 React Error Boundary caught an error:", error, errorInfo);
  }

  private handleReset = () => {
    window.location.href = "/";
  };

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center p-6 text-center">
          <div className="max-w-md w-full space-y-8">
            <div className="flex justify-center">
              <div className="w-24 h-24 bg-rose-50 dark:bg-rose-500/10 rounded-[2.5rem] flex items-center justify-center text-rose-500 animate-bounce">
                <AlertCircle size={48} />
              </div>
            </div>
            
            <div className="space-y-3">
              <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">Something went wrong.</h1>
              <p className="text-slate-500 font-medium">
                Our team has been notified. In the meantime, try reloading the page or returning home.
              </p>
            </div>

            {this.state.error && (
              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Technical Error</p>
                <code className="text-xs text-rose-500 font-mono break-all leading-relaxed">
                  {this.state.error.message}
                </code>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <PremiumButton 
                variant="primary" 
                className="flex-1 gap-2"
                onClick={this.handleReload}
              >
                <RefreshCcw size={16} /> Reload Page
              </PremiumButton>
              <PremiumButton 
                variant="outline" 
                className="flex-1 gap-2"
                onClick={this.handleReset}
              >
                <Home size={16} /> Go Home
              </PremiumButton>
            </div>

            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] pt-8">
              GradLeap LMS Resilience System
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
