"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Copy } from "lucide-react"

interface ShareSignatureLinkButtonProps {
  token: string
}

export default function ShareSignatureLinkButton({ token }: ShareSignatureLinkButtonProps) {
  const [copied, setCopied] = useState(false)

  const signatureUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/sign/${token}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(signatureUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("[v0] Failed to copy:", err)
    }
  }

  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={signatureUrl}
        readOnly
        className="flex-1 rounded-md border bg-white px-3 py-2 text-sm dark:bg-gray-950"
      />
      <Button onClick={handleCopy} variant="outline" size="sm">
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      </Button>
    </div>
  )
}
