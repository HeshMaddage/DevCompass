import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/home/SearchBar'
import TopicChips from '../components/home/TopicChips'
import LoadingOverlay from '../components/home/LoadingOverlay'
import HowItWorks from '../components/home/HowItWorks'
import { fetchRoadmap, RoadmapFetchError } from '../services/api'

const SUGGESTED_TOPICS = [
    'LangGraph',
    'CrewAI',
    'LangChain',
    'DSPy',
    'MCP',
    'FastAPI',
    'PyTorch',
    'LlamaIndex',
    'RAG',
]

function Home() {
    const [query, setQuery] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()

    const handleSubmit = async () => {
        setError(null)
        setLoading(true)
        try {
            const roadmap = await fetchRoadmap(query.trim())
            navigate('/dashboard', { state: { roadmap } })
        } catch (err) {
            const message =
                err instanceof RoadmapFetchError ? err.message : 'Something went wrong. Please try again.'
            setError(message)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return <LoadingOverlay />
    }


    return (
        <div className="relative min-h-screen flex flex-col items-center bg-bg-base px-4 pt-24 pb-16 overflow-x-hidden">
            {/* Soft decorative background glow */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,_var(--color-accent)_0%,_transparent_65%)] opacity-[0.2] blur-3xl pointer-events-none z-0" />

            <div className="relative max-w-4xl w-full flex flex-col items-center z-10 text-center">
                <h1 className="text-5xl font-bold text-text-primary">DevCompass AI</h1>
                <p className="text-text-muted mt-3">Your AI Learning Companion</p>

                <div className="mt-10 w-full flex justify-center">
                    <SearchBar value={query} onChange={setQuery} onSubmit={handleSubmit} />
                </div>

                <TopicChips topics={SUGGESTED_TOPICS} onSelect={setQuery} />

                {error && (
                    <p className="text-rose-600 text-sm mt-6 max-w-md">{error}</p>
                )}

                {/* How It Works Section */}
                <HowItWorks />

                {/* Tech Stack Footer Line */}
                <footer className="mt-24 text-xs text-text-muted">
                    Powered by Gemini · GitHub · YouTube · arXiv
                </footer>
            </div>
        </div>
    )
}

export default Home
