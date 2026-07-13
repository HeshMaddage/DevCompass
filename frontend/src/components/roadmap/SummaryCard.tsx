import { RoadmapResponse } from '../../types'

interface SummaryCardProps {
    data: Pick<RoadmapResponse, 'topic' | 'difficulty' | 'total_learning_time' | 'prerequisites'>
}

function SummaryCard({ data }: SummaryCardProps) {
    const { topic, difficulty, total_learning_time, prerequisites } = data

    // Left bar color based on difficulty
    const barColor = difficulty === 'Beginner' 
        ? 'bg-emerald-500' 
        : difficulty === 'Intermediate' 
        ? 'bg-accent' 
        : 'bg-rose-500'

    return (
        <div className="relative rounded-2xl border border-border-subtle bg-bg-surface p-6 pl-8 overflow-hidden">
            {/* Left-edge accent bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${barColor}`} />

            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl font-bold text-text-primary tracking-tight">{topic}</h1>

                <div className="flex gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm bg-bg-base border border-border-subtle text-text-muted">
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 20V10" />
                            <path d="M18 20V4" />
                            <path d="M6 20v-4" />
                        </svg>
                        {difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm bg-bg-base border border-border-subtle text-text-muted">
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                        </svg>
                        {total_learning_time}
                    </span>
                </div>
            </div>

            {prerequisites.length > 0 && (
                <div className="mt-5">
                    <p className="text-sm font-medium text-text-muted mb-2">Prerequisites</p>
                    <ul className="flex flex-col gap-1">
                        {prerequisites.map((item, i) => (
                            <li key={i} className="text-sm text-text-muted">
                                • {item}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default SummaryCard
