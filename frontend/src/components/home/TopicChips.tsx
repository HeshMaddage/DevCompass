interface TopicChipsProps {
    topics: string[]
    onSelect: (topic: string) => void
}

function TopicChips({ topics, onSelect }: TopicChipsProps) {
    return (
        <div className="flex flex-wrap justify-center gap-2 mt-6">
            {topics.map((topic) => (
                <button
                    key={topic}
                    type="button"
                    onClick={() => onSelect(topic)}
                    className="px-4 py-1.5 text-sm rounded-full border border-slate-700
                     text-slate-300 bg-slate-900 hover:bg-slate-800
                     hover:border-slate-500 transition-colors"
                >
                    {topic}
                </button>
            ))}
        </div>
    )
}

export default TopicChips
