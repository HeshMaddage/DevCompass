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
                className="flex-1 px-5 py-3 rounded-xl bg-bg-surface border border-border-subtle
                   text-text-primary placeholder-text-muted/60 focus:outline-none
                   focus:border-accent transition-colors"
            />
            <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-accent text-white font-bold
                   hover:bg-accent/90 transition-colors"
            >
                Search
            </button>
        </form>
    )
}

export default SearchBar
