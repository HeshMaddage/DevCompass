import { ResourceType } from '../../types'

const STYLES: Record<ResourceType, string> = {
    official: 'bg-blue-950 text-blue-300 border-blue-800',
    github: 'bg-slate-800 text-slate-200 border-slate-600',
    youtube: 'bg-red-950 text-red-300 border-red-800',
    paper: 'bg-purple-950 text-purple-300 border-purple-800',
}

const LABELS: Record<ResourceType, string> = {
    official: 'Official',
    github: 'GitHub',
    youtube: 'YouTube',
    paper: 'Paper',
}

interface ResourceTypeBadgeProps {
    type: ResourceType
}

function ResourceTypeBadge({ type }: ResourceTypeBadgeProps) {
    return (
        <span className={`text-xs px-2 py-0.5 rounded-full border ${STYLES[type]}`}>
            {LABELS[type]}
        </span>
    )
}

export default ResourceTypeBadge
