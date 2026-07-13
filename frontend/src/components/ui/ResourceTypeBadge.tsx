import { ResourceType } from '../../types'

const STYLES: Record<ResourceType, string> = {
    official: 'bg-blue-100 text-blue-700 border-blue-200',
    github: 'bg-slate-100 text-slate-700 border-slate-200',
    youtube: 'bg-red-100 text-red-700 border-red-200',
    paper: 'bg-bg-surface text-text-primary border-border-subtle',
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
