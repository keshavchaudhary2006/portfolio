"use client";

import { Component, type ReactNode } from "react";

interface WebGLBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface WebGLBoundaryState {
  hasError: boolean;
}

export class WebGLBoundary extends Component<
  WebGLBoundaryProps,
  WebGLBoundaryState
> {
  state: WebGLBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div
            aria-hidden="true"
            className="h-full w-full bg-[radial-gradient(circle_at_70%_40%,rgba(255,212,59,0.16),rgba(245,184,46,0.08)_45%,transparent_75%)]"
          />
        )
      );
    }

    return this.props.children;
  }
}
