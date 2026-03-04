"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Send, Bot, CheckCircle2, Pencil } from "lucide-react"
import { cn } from "@/lib/utils"
import type { CrmRecord } from "@/lib/crm-data"

type MsgContent =
  | { type: "text"; text: string }
  | { type: "record-card"; fields: { label: string; value: string }[]; title: string }
  | { type: "field-picker"; text: string; options: string[] }
  | { type: "confirm"; title: string; before: string; after: string; fieldLabel: string }

interface Msg {
  id: number
  content: MsgContent
  sender: "user" | "bot"
  time: string
}

type EditStep = "show-record" | "pick-field" | "awaiting-value" | "confirmed" | "idle"

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

function TypingDots() {
  return (
    <div className="flex items-start gap-2 px-1">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10">
        <Bot className="size-3.5 text-primary" />
      </div>
      <div className="rounded-2xl rounded-bl-md bg-secondary px-4 py-3">
        <div className="flex items-center gap-1">
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:0ms]" />
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:150ms]" />
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  )
}

interface CrmEditChatProps {
  record: CrmRecord
}

export function CrmEditChat({ record }: CrmEditChatProps) {
  const [messages, setMessages] = useState<Msg[]>([])
  const [input, setInput] = useState("")
  const [step, setStep] = useState<EditStep>("show-record")
  const [isTyping, setIsTyping] = useState(false)
  const [editingField, setEditingField] = useState<string | null>(null)
  const [currentFields, setCurrentFields] = useState(record.fields)
  const scrollRef = useRef<HTMLDivElement>(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const addBot = useCallback((content: MsgContent, delay = 900) => {
    setIsTyping(true)
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setIsTyping(false)
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + Math.random(), content, sender: "bot", time: getTime() },
        ])
        resolve()
      }, delay)
    })
  }, [])

  // Initial greeting: show the record then ask which field to edit
  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    async function init() {
      await addBot(
        {
          type: "record-card",
          title: `Registro ${record.id}`,
          fields: record.fields,
        },
        600
      )
      await addBot(
        {
          type: "field-picker",
          text: "Qual campo você gostaria de editar?",
          options: record.fields.map((f) => f.label),
        },
        800
      )
      setStep("pick-field")
    }
    init()
  }, [record, addBot])

  function handleFieldPick(label: string) {
    setEditingField(label)
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), content: { type: "text", text: label }, sender: "user", time: getTime() },
    ])
    setStep("awaiting-value")

    const currentValue = currentFields.find((f) => f.label === label)?.value ?? ""
    addBot({
      type: "text",
      text: `O valor atual de "${label}" é: "${currentValue}". Digite o novo valor:`,
    })
  }

  function handleSend() {
    if (!input.trim()) return
    const text = input.trim()

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), content: { type: "text", text }, sender: "user", time: getTime() },
    ])
    setInput("")

    if (step === "awaiting-value" && editingField) {
      const oldValue = currentFields.find((f) => f.label === editingField)?.value ?? ""
      const newFields = currentFields.map((f) =>
        f.label === editingField ? { ...f, value: text } : f
      )
      setCurrentFields(newFields)

      setStep("confirmed")
      addBot(
        {
          type: "confirm",
          title: "Campo atualizado com sucesso!",
          fieldLabel: editingField,
          before: oldValue,
          after: text,
        },
        1000
      ).then(() => {
        setStep("idle")
        addBot(
          {
            type: "field-picker",
            text: "Deseja editar outro campo?",
            options: [...record.fields.map((f) => f.label), "Finalizar"],
          },
          800
        ).then(() => {
          setStep("pick-field")
        })
      })
    } else if (step === "pick-field") {
      // User typed a field name instead of clicking
      const match = currentFields.find(
        (f) => f.label.toLowerCase() === text.toLowerCase()
      )
      if (match) {
        handleFieldPick(match.label)
      } else if (text.toLowerCase() === "finalizar") {
        addBot({
          type: "record-card",
          title: "Registro atualizado",
          fields: currentFields,
        })
        setStep("idle")
      } else {
        addBot({ type: "text", text: "Campo não encontrado. Selecione uma das opções acima." })
      }
    }
  }

  function renderContent(msg: Msg) {
    const { content } = msg

    if (content.type === "text") {
      return (
        <div
          className={cn(
            "max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
            msg.sender === "user"
              ? "rounded-br-md bg-primary text-primary-foreground"
              : "rounded-bl-md bg-secondary text-secondary-foreground"
          )}
        >
          {content.text}
        </div>
      )
    }

    if (content.type === "record-card") {
      return (
        <div className="max-w-[85%]">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 bg-primary/10 px-3.5 py-2.5">
              <Pencil className="size-4 text-primary" />
              <span className="text-xs font-semibold text-primary">{content.title}</span>
            </div>
            <div className="divide-y divide-border px-3.5">
              {content.fields.map((f, i) => (
                <div key={i} className="flex items-center justify-between py-2.5">
                  <span className="text-[11px] text-muted-foreground">{f.label}</span>
                  <span className="text-[11px] font-medium text-card-foreground">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    }

    if (content.type === "field-picker") {
      return (
        <div className="max-w-[85%] space-y-2">
          <div className="rounded-2xl rounded-bl-md bg-secondary px-3.5 py-2.5 text-sm leading-relaxed text-secondary-foreground">
            {content.text}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {content.options.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  if (opt === "Finalizar") {
                    setMessages((prev) => [
                      ...prev,
                      { id: Date.now(), content: { type: "text", text: "Finalizar" }, sender: "user", time: getTime() },
                    ])
                    addBot({
                      type: "record-card",
                      title: "Registro atualizado",
                      fields: currentFields,
                    })
                    setStep("idle")
                  } else {
                    handleFieldPick(opt)
                  }
                }}
                className={cn(
                  "rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-card-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 active:scale-[0.97]",
                  opt === "Finalizar" && "border-primary/30 bg-primary/5 text-primary"
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )
    }

    if (content.type === "confirm") {
      return (
        <div className="max-w-[85%]">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 bg-primary/10 px-3.5 py-2.5">
              <CheckCircle2 className="size-4 text-primary" />
              <span className="text-xs font-semibold text-primary">{content.title}</span>
            </div>
            <div className="px-3.5 py-3 space-y-2">
              <p className="text-[11px] font-medium text-card-foreground">{content.fieldLabel}</p>
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-destructive/10 px-2 py-1 text-[10px] line-through text-muted-foreground">
                  {content.before}
                </span>
                <span className="text-muted-foreground">{"→"}</span>
                <span className="rounded-md bg-primary/10 px-2 py-1 text-[10px] font-semibold text-primary">
                  {content.after}
                </span>
              </div>
            </div>
          </div>
        </div>
      )
    }

    return null
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      <div ref={scrollRef} className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "flex flex-col gap-1",
              msg.sender === "user" ? "items-end" : "items-start"
            )}
          >
            {msg.sender === "bot" && (
              <div className="flex items-center gap-1.5 px-1 pb-0.5">
                <div className="flex size-5 items-center justify-center rounded-full bg-primary/10">
                  <Bot className="size-3 text-primary" />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground">Assistente</span>
              </div>
            )}
            {renderContent(msg)}
            <span className="px-1 text-[10px] text-muted-foreground">{msg.time}</span>
          </div>
        ))}
        {isTyping && <TypingDots />}
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card px-3 py-2.5">
        <div className="flex items-center gap-2 rounded-full border border-input bg-background px-4 py-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Digite o novo valor..."
            className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            aria-label="Campo de edição"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
            aria-label="Enviar"
          >
            <Send className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
