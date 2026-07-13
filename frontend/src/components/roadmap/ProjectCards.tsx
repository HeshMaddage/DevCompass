import { useState } from 'react'
import { Project } from '../../types'

interface ProjectCardsProps {
    projects: Project[]
}

const LEVEL_STYLES: Record<Project['level'], string> = {
    Beginner: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    Intermediate: 'bg-amber-100 text-amber-700 border-amber-200',
    Advanced: 'bg-rose-100 text-rose-700 border-rose-200',
}

function ProjectCard({ project }: { project: Project }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <div className="rounded-xl border border-border-subtle bg-bg-surface p-5 flex flex-col gap-3
                        hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/10 transition-all duration-200">
            <div className="flex items-start justify-between gap-4">
                <h3 className="text-text-primary font-semibold">{project.title}</h3>
                <span
                    className={`text-xs px-2 py-0.5 rounded-full border shrink-0 ${LEVEL_STYLES[project.level]}`}
                >
                    {project.level}
                </span>
            </div>

            <p className="text-sm text-text-muted">{project.description}</p>

            <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                    <span
                        key={tech}
                        className="text-xs px-2 py-0.5 rounded-full bg-bg-base text-text-muted border border-border-subtle"
                    >
                        {tech}
                    </span>
                ))}
            </div>

            <p className="text-xs text-text-muted">Estimated duration: {project.estimated_duration}</p>

            {expanded && (
                <div className="mt-2 flex flex-col gap-3 border-t border-border-subtle pt-3">
                    <div>
                        <p className="text-sm font-semibold text-text-primary mb-1">Implementation steps</p>
                        <ol className="list-decimal list-inside flex flex-col gap-1">
                            {project.implementation_steps.map((step, i) => (
                                <li key={i} className="text-sm text-text-muted">
                                    {step}
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-text-primary mb-1">Expected outcome</p>
                        <p className="text-sm text-text-muted">{project.expected_outcome}</p>
                    </div>
                </div>
            )}

            <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="self-start px-4 py-1.5 rounded-lg bg-accent text-white text-sm
                   font-semibold hover:bg-accent/90 transition-colors mt-1"
            >
                {expanded ? 'Hide Details' : 'View Details'}
            </button>
        </div>
    )
}

function ProjectCards({ projects }: ProjectCardsProps) {
    return (
        <div className="flex flex-col gap-4">
            {projects.map((project) => (
                <ProjectCard key={project.level} project={project} />
            ))}
        </div>
    )
}

export default ProjectCards
