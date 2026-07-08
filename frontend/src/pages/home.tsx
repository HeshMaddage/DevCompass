import { useState } from 'react'
import SearchBar from '../components/home/SearchBar'
import TopicChips from '../components/home/TopicChips'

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

    const handleSubmit = () => {
        // Task 9 wires this to the real n8n webhook call + navigation to /dashboard.
        console.log('Searching for:', query)
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 px-4">
            <h1 className="text-5xl font-bold text-white text-center">DevCompass AI</h1>
            <p className="text-slate-400 mt-3 text-center">Your AI Learning Companion</p>

            <div className="mt-10 w-full flex justify-center">
                <SearchBar value={query} onChange={setQuery} onSubmit={handleSubmit} />
            </div>

            <TopicChips topics={SUGGESTED_TOPICS} onSelect={setQuery} />
        </div>
    )
}

export default Home
