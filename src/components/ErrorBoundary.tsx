import { Component, type ReactNode } from "react";
import { ShieldAlert } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#060606] text-white flex flex-col items-center justify-center gap-4 p-6 text-center">
          <ShieldAlert size={32} className="text-red-500" />
          <h1 className="text-sm font-sans font-medium text-white">Unexpected Error</h1>
          <p className="text-xs text-[#A0A0A0] max-w-md font-sans leading-relaxed">
            {this.state.error?.message || "An unexpected error occurred."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-[#131313] hover:bg-[#181818] border border-white/5 hover:border-white/10 rounded-xl text-xs font-sans font-medium text-white transition-all mt-2"
          >
            Reload Application
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
