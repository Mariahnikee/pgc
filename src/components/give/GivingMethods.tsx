import { useState } from 'react'
import { givingMethods, type GivingMethod } from '../../content/site'

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); the handle is still selectable.
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Copied' : `Copy ${label} details`}
      className="inline-flex items-center gap-1.5 rounded-[3px] border border-ink/20 px-2.5 py-1.5 text-[9px] font-medium text-ink transition-colors hover:border-ink/50"
    >
      {copied ? (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
          <path d="M1.5 5.2l2.2 2.2 4.8-4.9" stroke="currentColor" strokeWidth="1.1" />
        </svg>
      ) : (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
          <rect x="3" y="3" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="0.8" />
          <path d="M6.5 1.5H2.5a1 1 0 00-1 1v4" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      )}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function MethodCard({ method }: { method: GivingMethod }) {
  return (
    <div className="flex flex-col bg-cream-2 px-[22px] pt-[24px] pb-[22px]">
      <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-gold">{method.name}</p>
      <p className="mt-3 font-serif text-[20px] leading-tight [overflow-wrap:anywhere] md:text-[18px]">{method.handle}</p>
      <p className="mt-2 text-[10px] leading-[1.6] text-muted-light">{method.note}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <CopyButton value={method.handle} label={method.name} />
        {method.href && (
          <a
            href={method.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-[3px] bg-[#1c1a17] px-2.5 py-1.5 text-[9px] font-medium text-cream transition-colors hover:bg-black"
          >
            Open {method.name} →
          </a>
        )}
      </div>
    </div>
  )
}

export default function GivingMethods() {
  return (
    <div>
      <div className="md:flex md:items-end md:justify-between md:gap-10">
        <h2 className="font-serif text-[21px] leading-tight md:text-[34px]">Ways to give</h2>
        <p className="mt-3 max-w-[340px] text-[10px] leading-[1.75] text-muted-light md:mt-0 md:mb-1 md:text-[11px]">
          You can support PGC through Zelle, Cash App or Venmo using the details below. Please check the name before
          you send.
        </p>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-[14px] sm:grid-cols-3 md:mt-[34px]">
        {givingMethods.map((m) => (
          <MethodCard key={m.name} method={m} />
        ))}
      </div>
    </div>
  )
}
