import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SearchBar from '../components/home/SearchBar'
import TopicChips from '../components/home/TopicChips'
import LoadingOverlay from '../components/home/LoadingOverlay'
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
        <div className="min-h-screen flex flex-col items-center justify-center bg-bg-base px-4">
            <h1 className="text-5xl font-bold text-text-primary text-center">DevCompass AI</h1>
            <p className="text-text-muted mt-3 text-center">Your AI Learning Companion</p>

            <div className="mt-10 w-full flex justify-center">
                <SearchBar value={query} onChange={setQuery} onSubmit={handleSubmit} />
            </div>

            <TopicChips topics={SUGGESTED_TOPICS} onSelect={setQuery} />

            {error && (
                <p className="text-rose-600 text-sm mt-6 text-center max-w-md">{error}</p>
            )}

        </div>
    )
}

export default Home
