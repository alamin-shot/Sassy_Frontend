// frontend/src/components/shared/error-boundary.tsx
"use client";

import { Component, type ReactNode } from "react";
import { Button } from "@/components/shared/ui/button";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex h-full flex-col items-center justify-center p-6">
            <p className="text-muted-foreground">
              Something went wrong in this component.
            </p>
            <Button
              className="mt-3"
              variant="outline"
              onClick={() => this.setState({ hasError: false })}
            >
              Retry
            </Button>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
