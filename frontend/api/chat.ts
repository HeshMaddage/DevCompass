import type { VercelRequest, VercelResponse } from '@vercel/node'

interface ChatMessage {
    role: 'user' | 'assistant'
    content: string
}

interface ChatRequestBody {
    topic: string
    roadmap_summary: string
    message: string
    history?: ChatMessage[]
}

const GEMINI_API_KEY = process.env.GEMINI_API_KEY
const GEMINI_ENDPOINT =
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent'

// Keep history bounded so token cost per request stays predictable.
const MAX_HISTORY_MESSAGES = 8

export default async function handler(req: VercelRequest, res: VercelResponse) {
    // Basic CORS so local Vite dev (different port) and your deployed frontend can call this.
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

    if (req.method === 'OPTIONS') {
        return res.status(200).end()
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' })
    }

    if (!GEMINI_API_KEY) {
        return res.status(500).json({ error: 'Server misconfiguration: missing GEMINI_API_KEY' })
    }

    const { topic, roadmap_summary, message, history = [] } = req.body as ChatRequestBody

    if (!topic || !message) {
        return res.status(400).json({ error: 'Missing required fields: topic and message' })
    }

    const trimmedHistory = history.slice(-MAX_HISTORY_MESSAGES)

    const systemInstruction = `You are a helpful learning assistant inside DevCompass AI, an AI learning roadmap tool.

The user is currently viewing a generated learning roadmap for the topic: "${topic}".

Here is a summary of that roadmap for context:
${roadmap_summary}

Answer the user's questions ONLY in relation to this topic and roadmap — helping them understand concepts, resources, prerequisites, or how to approach the learning path. If they ask something completely unrelated to this topic or to learning it, politely redirect them back to the roadmap. Keep answers concise and practical, ideally under 150 words unless the question genuinely requires more detail.`

    const contents = [
        ...trimmedHistory.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }],
        })),
        { role: 'user', parts: [{ text: message }] },
    ]

    try {
        const response = await fetch(`${GEMINI_ENDPOINT}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                system_instruction: { parts: [{ text: systemInstruction }] },
                contents,
            }),
        })

        if (!response.ok) {
            const errText = await response.text()
            console.error('Gemini API error:', errText)
            return res.status(502).json({ error: 'Failed to get a response from the assistant.' })
        }

        const data = await response.json()
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text

        if (!reply) {
            return res.status(502).json({ error: 'The assistant returned an empty response.' })
        }

        return res.status(200).json({ reply })
    } catch (err) {
        console.error('Chat handler error:', err)
        return res.status(500).json({ error: 'Something went wrong. Please try again.' })
    }
}
