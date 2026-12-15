"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function useCopyWithToast() {
  const { toast } = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current != null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyText = useCallback(
    async (
      id: string,
      text: string,
      msgs: {
        title: string;
        description?: string;
        failTitle?: string;
        failDescription?: string;
      },
    ) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        toast({ title: msgs.title, description: msgs.description });
        if (timerRef.current != null) window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
          timerRef.current = null;
          setCopiedId((prev) => (prev === id ? null : prev));
        }, 1800);
      } catch {
        toast({
          title: msgs.failTitle ?? "کپی انجام نشد",
          description: msgs.failDescription ?? msgs.description ?? text,
        });
      }
    },
    [toast],
  );

  return { copiedId, copyText };
}
