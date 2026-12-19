import { useCallback, useState } from 'react';
import { useToast } from '../../../../providers/ToastProvider';

async function writeToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function useCopySnippet(toastTitle: string, resetMs = 2000) {
  const { notify } = useToast();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = useCallback(
    async (key: string, text: string) => {
      const ok = await writeToClipboard(text);
      if (ok) {
        setCopiedKey(key);
        notify({ title: toastTitle, tone: 'success' });
        window.setTimeout(() => {
          setCopiedKey((current) => (current === key ? null : current));
        }, resetMs);
      }
    },
    [notify, resetMs, toastTitle],
  );

  return { copiedKey, copyText };
}
