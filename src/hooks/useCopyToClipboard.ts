import { useCallback, useState, useEffect } from 'react'

/**
 * useCopyToClipboard — copy arbitrary text to the OS clipboard and
 * expose a transient "just copied" flag for UI affordances ("Copied!"
 * tooltip, briefly-greyed icon, etc.).
 *
 * Returns:
 *   - copy(text): writes `text` to navigator.clipboard. Returns a
 *     Promise<boolean> indicating whether the write succeeded.
 *     Falls back gracefully when the Clipboard API is unavailable
 *     (older browsers, insecure contexts, sandboxed iframes).
 *   - copied: true for `resetMs` milliseconds after a successful copy.
 *     Defaults to 1500ms so a "Copied!" pill has time to read but
 *     doesn't linger.
 *   - error: the last failure surfaced by navigator.clipboard.writeText,
 *     null on success or initial state.
 *
 * Typical use inside a message bubble:
 *
 *   const { copy, copied } = useCopyToClipboard()
 *   <button onClick={() => copy(message.text)}>
 *     {copied ? 'Copied!' : 'Copy'}
 *   </button>
 *
 * Design notes:
 *   - We deliberately avoid document.execCommand('copy') fallbacks —
 *     it's deprecated everywhere modern, and our target is browsers
 *     where navigator.clipboard exists. Surfacing the failure via
 *     `error` lets the consumer render a manual-copy hint instead.
 *   - The reset timer is cleared on unmount to avoid a setState-after-
 *     unmount warning when a user copies and immediately navigates away.
 */
export interface UseCopyToClipboardOptions {
   /** Milliseconds before `copied` flips back to false. Default 1500. */
   resetMs?: number
}

export interface UseCopyToClipboardResult {
   copy: (text: string) => Promise<boolean>
   copied: boolean
   error: Error | null
}

export function useCopyToClipboard(
   options: UseCopyToClipboardOptions = {}
): UseCopyToClipboardResult {
   const { resetMs = 1500 } = options
   const [copied, setCopied] = useState(false)
   const [error, setError] = useState<Error | null>(null)

   const copy = useCallback(
      async (text: string): Promise<boolean> => {
         if (typeof navigator === 'undefined' || !navigator.clipboard) {
            const err = new Error('Clipboard API unavailable in this context')
            setError(err)
            setCopied(false)
            return false
         }
         try {
            await navigator.clipboard.writeText(text)
            setError(null)
            setCopied(true)
            return true
         } catch (e) {
            const err = e instanceof Error ? e : new Error(String(e))
            setError(err)
            setCopied(false)
            return false
         }
      },
      []
   )

   useEffect(() => {
      if (!copied) return
      const handle = window.setTimeout(() => setCopied(false), resetMs)
      return () => window.clearTimeout(handle)
   }, [copied, resetMs])

   return { copy, copied, error }
}
