import { Component } from "react";
import { RotateCcw } from "lucide-react";

// Catches failed page loads (for example, a lazy page that could not be fetched offline)
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;

    return (
      <div className="grid min-h-[60vh] place-items-center px-6 text-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Couldn't load this page</h1>
          <p className="mx-auto mt-3 max-w-sm text-paper/60">
            Check your connection and try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mx-auto mt-6 flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-ink"
          >
            <RotateCcw size={16} /> Reload
          </button>
        </div>
      </div>
    );
  }
}
