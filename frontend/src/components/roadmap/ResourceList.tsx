import { AllResource, ResourceType } from '../../types'
import ResourceTypeBadge from '../ui/ResourceTypeBadge'

interface ResourceListProps {
    resources: AllResource[]
    filterType: ResourceType
}

const EMPTY_MESSAGES: Record<ResourceType, string> = {
    official: 'No official documentation found for this topic.',
    github: 'No GitHub repositories found for this topic.',
    youtube: 'No YouTube tutorials found for this topic.',
    paper: 'No research papers found for this topic.',
}

function formatStars(stars?: number): string | null {
    if (!stars) return null
    if (stars >= 1000) return `${(stars / 1000).toFixed(1)}k ★`
    return `${stars} ★`
}

function ResourceList({ resources, filterType }: ResourceListProps) {
    const filtered = [...resources]
        .filter((r) => r.resource_type === filterType)
        // Highest-scoring / most-starred first when metadata is available.
        .sort((a, b) => (b.metadata?.score ?? 0) - (a.metadata?.score ?? 0))

    if (filtered.length === 0) {
        return (
            <p className="text-sm text-slate-500 italic">
                {EMPTY_MESSAGES[filterType]}
            </p>
        )
    }

    return (
        <div className="flex flex-col gap-4">
            {filtered.map((resource) => (
                <div
                    key={resource.url}
                    className="rounded-xl border border-slate-800 bg-slate-900 p-5 flex flex-col gap-3"
                >
                    <div className="flex items-start justify-between gap-4">
                        <h3 className="text-white font-medium">{resource.title}</h3>
                        <ResourceTypeBadge type={resource.resource_type} />
                    </div>

                    {resource.description && (
                        <p className="text-sm text-slate-400 line-clamp-3">{resource.description}</p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        {resource.metadata?.language && <span>{resource.metadata.language}</span>}
                        {formatStars(resource.metadata?.stars) && (
                            <span>{formatStars(resource.metadata?.stars)}</span>
                        )}
                        {resource.metadata?.channel && <span>{resource.metadata.channel}</span>}
                        {resource.metadata?.authors && resource.metadata.authors.length > 0 && (
                            <span>{resource.metadata.authors.slice(0, 2).join(', ')}</span>
                        )}
                    </div>

                    <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start px-4 py-1.5 rounded-lg bg-white text-slate-950 text-sm
                       font-medium hover:bg-slate-200 transition-colors"
                    >
                        Open
                    </a>
                </div>
            ))}
        </div>
    )
}

export default ResourceList
