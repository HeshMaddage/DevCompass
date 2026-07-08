import { RoadmapResponse } from '../../types'

interface SummaryCardProps {
    data: Pick<RoadmapResponse, 'topic' | 'difficulty' | 'total_learning_time' | 'prerequisites'>
}

function SummaryCard({ data }: SummaryCardProps) {
    const { topic, difficulty, total_learning_time, prerequisites } = data

    return (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl font-bold text-white">{topic}</h1>

                <div className="flex gap-3">
                    <span className="px-3 py-1 rounded-full text-sm bg-slate-800 text-slate-200">
                        {difficulty}
                    </span>
                    <span className="px-3 py-1 rounded-full text-sm bg-slate-800 text-slate-200">
                        {total_learning_time}
                    </span>
                </div>
            </div>

            {prerequisites.length > 0 && (
                <div className="mt-5">
                    <p className="text-sm font-medium text-slate-400 mb-2">Prerequisites</p>
                    <ul className="flex flex-col gap-1">
                        {prerequisites.map((item, i) => (
                            <li key={i} className="text-sm text-slate-300">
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
