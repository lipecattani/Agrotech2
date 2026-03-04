"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Send, Bot, CheckCircle2, Package, ShoppingCart, Wheat, DollarSign } from "lucide-react"
import { cn } from "@/lib/utils"

type MessageContent =
  | { type: "text"; text: string }
  | { type: "menu"; text: string; options: { label: string; icon: string }[] }
  | { type: "form-request"; text: string; fields: string[] }
  | { type: "receipt"; title: string; fields: { label: string; value: string }[]; footer: string }

interface Message {
  id: number
  content: MessageContent
  sender: "user" | "bot"
  time: string
}

type ConversationStep = "idle" | "greeted" | "option-selected" | "awaiting-data" | "done"

function getTime() {
  return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
}

const menuIcons: Record<string, typeof Package> = {
  "Cadastrar produto": Package,
  "Realizar compra": ShoppingCart,
  "Registrar colheita": Wheat,
  "Registrar venda": DollarSign,
}

function TypingIndicator() {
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

export function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [step, setStep] = useState<ConversationStep>("idle")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, isTyping])

  const addBotMessage = useCallback((content: MessageContent, delay = 1200) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + Math.random(), content, sender: "bot", time: getTime() },
      ])
    }, delay)
  }, [])

  function handleSend() {
    if (!input.trim()) return
    const userText = input.trim()

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), content: { type: "text", text: userText }, sender: "user", time: getTime() },
    ])
    setInput("")

    // Conversation state machine
    if (step === "idle") {
      // Any greeting triggers the menu
      setStep("greeted")
      addBotMessage({
        type: "menu",
        text: "Ola, como posso te ajudar hoje?",
        options: [
          { label: "Cadastrar produto", icon: "package" },
          { label: "Realizar compra", icon: "cart" },
          { label: "Registrar colheita", icon: "wheat" },
          { label: "Registrar venda", icon: "dollar" },
        ],
      })
    } else if (step === "greeted") {
      // User picked an option
      setStep("awaiting-data")
      addBotMessage({
        type: "form-request",
        text: "Certo! Para cadastrar o produto, me informe os seguintes dados:",
        fields: [
          "Nome do produto",
          "Tipo (insumo, grao, animal, etc.)",
          "Unidade de medida padrao",
          "Categoria contabil",
        ],
      })
    } else if (step === "awaiting-data") {
      // User provided data, show receipt
      setStep("done")
      addBotMessage(
        {
          type: "receipt",
          title: "Produto cadastrado com sucesso!",
          fields: [
            { label: "Nome", value: "Soja Orgânica Premium" },
            { label: "Tipo", value: "Grão" },
            { label: "Unidade", value: "Tonelada (t)" },
            { label: "Categoria", value: "Estoque - Produtos Agrícolas" },
            { label: "Código", value: "PRD-2024-00847" },
            { label: "Data", value: new Date().toLocaleDateString("pt-BR") },
          ],
          footer: "Registro salvo no sistema. Deseja realizar outra operação?",
        },
        1600
      )
    } else {
      // After done, restart
      setStep("greeted")
      addBotMessage({
        type: "menu",
        text: "Claro! O que gostaria de fazer agora?",
        options: [
          { label: "Cadastrar produto", icon: "package" },
          { label: "Realizar compra", icon: "cart" },
          { label: "Registrar colheita", icon: "wheat" },
          { label: "Registrar venda", icon: "dollar" },
        ],
      })
    }
  }

  function handleMenuOption(label: string) {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), content: { type: "text", text: label }, sender: "user", time: getTime() },
    ])
    setStep("awaiting-data")
    addBotMessage({
      type: "form-request",
      text: "Certo! Para cadastrar o produto, me informe os seguintes dados:",
      fields: [
        "Nome do produto",
        "Tipo (insumo, grao, animal, etc.)",
        "Unidade de medida padrao",
        "Categoria contabil",
      ],
    })
  }

  function renderContent(msg: Message) {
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

    if (content.type === "menu") {
      return (
        <div className="max-w-[85%] space-y-2">
          <div className="rounded-2xl rounded-bl-md bg-secondary px-3.5 py-2.5 text-sm leading-relaxed text-secondary-foreground">
            {content.text}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {content.options.map((opt) => {
              const Icon = menuIcons[opt.label] || Package
              return (
                <button
                  key={opt.label}
                  onClick={() => handleMenuOption(opt.label)}
                  className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2.5 text-left text-xs font-medium text-card-foreground transition-colors hover:border-primary/40 hover:bg-primary/5 active:scale-[0.97]"
                >
                  <Icon className="size-4 shrink-0 text-primary" />
                  <span>{opt.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      )
    }

    if (content.type === "form-request") {
      return (
        <div className="max-w-[85%] space-y-2">
          <div className="rounded-2xl rounded-bl-md bg-secondary px-3.5 py-2.5 text-sm leading-relaxed text-secondary-foreground">
            {content.text}
          </div>
          <div className="rounded-xl border border-border bg-card px-3.5 py-3">
            <ul className="space-y-2">
              {content.fields.map((field, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-card-foreground">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{field}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )
    }

    if (content.type === "receipt") {
      return (
        <div className="max-w-[85%] space-y-2">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            {/* Header */}
            <div className="flex items-center gap-2 bg-primary/10 px-3.5 py-2.5">
              <CheckCircle2 className="size-5 text-primary" />
              <span className="text-sm font-semibold text-primary">{content.title}</span>
            </div>
            {/* Fields */}
            <div className="divide-y divide-border px-3.5">
              {content.fields.map((f, i) => (
                <div key={i} className="flex items-center justify-between py-2.5">
                  <span className="text-xs text-muted-foreground">{f.label}</span>
                  <span className="text-xs font-medium text-card-foreground">{f.value}</span>
                </div>
              ))}
            </div>
            {/* Footer */}
            <div className="border-t border-border bg-secondary/50 px-3.5 py-2.5">
              <p className="text-xs leading-relaxed text-muted-foreground">{content.footer}</p>
            </div>
          </div>
        </div>
      )
    }

    return null
  }

  return (
    <div className="flex flex-1 flex-col overflow-hidden">
      {/* Messages */}
      <div ref={scrollRef} className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
        {messages.length === 0 && (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10">
              <Bot className="size-7 text-primary" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-foreground">Assistente AgroTech</p>
              <p className="max-w-[200px] text-xs leading-relaxed text-muted-foreground">
                {"Envie uma mensagem para começar. Diga \"Oi\" para ver as opções disponíveis."}
              </p>
            </div>
          </div>
        )}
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
            <span className="px-1 text-[10px] text-muted-foreground">
              {msg.time}
            </span>
          </div>
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      {/* Input */}
      <div className="border-t border-border bg-card px-3 py-2.5">
        <div className="flex items-center gap-2 rounded-full border border-input bg-background px-4 py-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Digite uma mensagem..."
            className="flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            aria-label="Campo de mensagem"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
            aria-label="Enviar mensagem"
          >
            <Send className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
