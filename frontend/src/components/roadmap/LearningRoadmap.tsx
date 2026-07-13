import { LearningStage } from '../../types'
import ResourceTypeBadge from '../ui/ResourceTypeBadge'

interface LearningRoadmapProps {
    stages: LearningStage[]
}

function LearningRoadmap({ stages }: LearningRoadmapProps) {
    return (
        <div className="flex flex-col">
            {stages.map((stage, index) => (
                <div key={stage.stage} className="flex gap-4">
                    {/* Timeline rail: number + connecting line */}
                    <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-sm font-semibold text-white shrink-0">
                            {stage.stage}
                        </div>
                        {index < stages.length - 1 && (
                            <div className="w-px flex-1 bg-border-subtle my-1" />
                        )}
                    </div>

                    {/* Stage content */}
                    <div className="pb-8 flex-1">
                        <div className="flex flex-wrap items-center gap-3">
                            <h3 className="text-lg font-semibold text-text-primary">{stage.title}</h3>
                            <span className="text-xs text-text-muted">{stage.estimated_time}</span>
                        </div>

                        <p className="text-sm text-text-muted mt-1">{stage.goal}</p>

                        {stage.reason && (
                            <p className="text-sm text-text-muted italic mt-2">{stage.reason}</p>
                        )}

                        {stage.resources.length > 0 && (
                            <div className="flex flex-col gap-2 mt-4">
                                {stage.resources.map((resource) => (
                                    <a
                                        key={resource.url}
                                        href={resource.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm text-text-primary hover:text-accent
                               bg-bg-surface border border-border-subtle rounded-lg px-3 py-2
                               hover:border-accent hover:shadow-sm transition-all w-fit"
                                    >
                                        <ResourceTypeBadge type={resource.resource_type} />
                                        <span>{resource.title}</span>
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default LearningRoadmap
