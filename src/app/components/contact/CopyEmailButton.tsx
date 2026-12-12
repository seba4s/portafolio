import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { toast } from 'sonner'
import { useTranslations } from '../../i18n/translations'

/** Copia el email al portapapeles; si no se puede, el toast de error muestra el email para copiarlo a mano. */
export function CopyEmailButton({ email }: { email: string }) {
  const t = useTranslations()
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      toast.success(t.contact.copied)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error(`${t.contact.copyFailed}: ${email}`)
    }
  }

  const Icon = copied ? Check : Copy
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={t.contact.copyEmail}
      className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-line text-fg transition-[transform,opacity] duration-200 hover:scale-105 hover:border-fg active:scale-95 md:size-14"
    >
      <Icon aria-hidden size={20} />
    </button>
  )
}
