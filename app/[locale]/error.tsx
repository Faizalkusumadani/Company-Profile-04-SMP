"use client";

import { useEffect } from "react";
import ErrorView from "@/components/ErrorView";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorView code={500} onRetry={retry} />;
}
