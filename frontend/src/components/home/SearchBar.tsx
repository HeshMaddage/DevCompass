import { FormEvent } from 'react'

interface SearchBarProps {
    value: string
    onChange: (value: string) => void
    onSubmit: () => void
}

function SearchBar({ value, onChange, onSubmit }: SearchBarProps) {
    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        if (value.trim().length > 0) {
            onSubmit()
        }
    }

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-xl flex gap-2">
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Enter an AI technology, e.g. LangGraph"
                className="flex-1 px-5 py-3 rounded-xl bg-slate-900 border border-slate-700
                   text-white placeholder-slate-500 focus:outline-none
                   focus:border-slate-400 transition-colors"
            />
            <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-white text-slate-950 font-semibold
                   hover:bg-slate-200 transition-colors"
            >
                Search
            </button>
        </form>
    )
}

export default SearchBar
