"use client";

import * as React from "react";
import { Container } from "@/components/common/container";
import { ErrorState } from "@/components/common/error-state";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-architectural-grid flex min-h-screen items-center py-24">
      <Container>
        <ErrorState onRetry={reset} />
      </Container>
    </div>
  );
}
