import { useState, useRef, useEffect, FormEvent } from 'react'
import { RoadmapResponse, ChatMessage } from '../../types'
import { sendChatMessage } from '../../services/chatApi'

interface ChatWidgetProps {
    roadmap: RoadmapResponse
}

function ChatWidget({ roadmap }: ChatWidgetProps) {
    const [isOpen, setIsOpen] = useState(false)
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, loading])

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        const trimmed = input.trim()
        if (!trimmed || loading) return

        const userMessage: ChatMessage = { role: 'user', content: trimmed }
        const newMessages = [...messages, userMessage]
        setMessages(newMessages)
        setInput('')
        setError(null)
        setLoading(true)

        try {
            const reply = await sendChatMessage(roadmap, trimmed, newMessages)
            setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
        } catch {
            setError('Could not reach the assistant. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            {/* Floating toggle button */}
            <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-accent text-white
                   shadow-lg shadow-accent/20 hover:bg-accent/90 transition-colors
                   flex items-center justify-center z-50 cursor-pointer"
                aria-label={isOpen ? 'Close chat' : 'Open chat'}
            >
                {isOpen ? (
                    <span className="text-xl">✕</span>
                ) : (
                    <span className="text-xl">💬</span>
                )}
            </button>

            {/* Chat panel */}
            {isOpen && (
                <div
                    className="fixed bottom-24 right-6 w-[360px] max-w-[calc(100vw-3rem)] h-[480px]
                     bg-bg-surface border border-border-subtle rounded-2xl shadow-2xl
                     flex flex-col z-50"
                >
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-border-subtle">
                        <p className="text-sm font-bold text-text-primary">Ask about {roadmap.topic}</p>
                        <p className="text-xs text-text-muted">Grounded in this roadmap</p>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
                        {messages.length === 0 && (
                            <p className="text-sm text-text-muted italic">
                                Ask me anything about this roadmap — resources, prerequisites, project ideas,
                                or how to get started.
                            </p>
                        )}

                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${msg.role === 'user'
                                        ? 'self-end bg-accent text-white font-medium'
                                        : 'self-start bg-bg-base border border-border-subtle text-text-primary'
                                    }`}
                            >
                                {msg.content}
                            </div>
                        ))}

                        {loading && (
                            <div className="self-start bg-bg-base border border-border-subtle text-text-muted rounded-xl px-3 py-2 text-sm">
                                Thinking...
                            </div>
                        )}

                        {error && <p className="text-xs text-rose-600">{error}</p>}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSubmit} className="p-3 border-t border-border-subtle flex gap-2">
                        <input
                            type="text"
                            name="chat-message"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask a question..."
                            className="flex-1 px-3 py-2 rounded-lg bg-bg-base border border-border-subtle
                         text-text-primary text-sm placeholder-text-muted/60 focus:outline-none
                         focus:border-accent"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-3 py-2 rounded-lg bg-accent text-white text-sm font-semibold
                         hover:bg-accent/90 transition-colors disabled:opacity-50 cursor-pointer"
                        >
                            Send
                        </button>
                    </form>
                </div>
            )}
        </>
    )
}

export default ChatWidget
