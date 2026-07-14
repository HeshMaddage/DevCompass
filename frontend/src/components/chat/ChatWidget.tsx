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
                className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-white text-slate-950
                   shadow-lg hover:bg-slate-200 transition-colors flex items-center
                   justify-center z-50"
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
                     bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl
                     flex flex-col z-50"
                >
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-slate-800">
                        <p className="text-sm font-semibold text-white">Ask about {roadmap.topic}</p>
                        <p className="text-xs text-slate-500">Grounded in this roadmap</p>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto px-4 py-3 flex flex-col gap-3">
                        {messages.length === 0 && (
                            <p className="text-sm text-slate-500 italic">
                                Ask me anything about this roadmap — resources, prerequisites, project ideas,
                                or how to get started.
                            </p>
                        )}

                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${msg.role === 'user'
                                        ? 'self-end bg-white text-slate-950'
                                        : 'self-start bg-slate-800 text-slate-200'
                                    }`}
                            >
                                {msg.content}
                            </div>
                        ))}

                        {loading && (
                            <div className="self-start bg-slate-800 text-slate-400 rounded-xl px-3 py-2 text-sm">
                                Thinking...
                            </div>
                        )}

                        {error && <p className="text-xs text-red-400">{error}</p>}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSubmit} className="p-3 border-t border-slate-800 flex gap-2">
                        <input
                            type="text"
                            name="chat-message"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Ask a question..."
                            className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700
                         text-white text-sm placeholder-slate-500 focus:outline-none
                         focus:border-slate-500"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-3 py-2 rounded-lg bg-white text-slate-950 text-sm font-medium
                         hover:bg-slate-200 transition-colors disabled:opacity-50"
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
