import { SkillGapItem } from '../../types'

interface SkillGapPanelProps {
    skillGap: SkillGapItem[]
    overallReadiness: string
    preparationTips: string[]
}

function SkillGapPanel({ skillGap, overallReadiness, preparationTips }: SkillGapPanelProps) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
                {(skillGap || []).map((skill) => (
                    <div
                        key={skill.skill_name}
                        className="rounded-xl border border-border-subtle bg-bg-surface p-5 flex flex-col gap-3
                                   hover:-translate-y-0.5 hover:shadow-md hover:shadow-accent/10 transition-all duration-200"
                    >
                        <div className="flex items-center justify-between gap-4">
                            <h3 className="text-text-primary font-semibold text-base">{skill.skill_name}</h3>
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-accent/10 text-accent font-semibold shrink-0">
                                {skill.preparation_time}
                            </span>
                        </div>

                        <p className="text-sm text-text-muted">{skill.why_it_matters}</p>

                        <div className="mt-1">
                            <p className="text-xs font-semibold text-text-muted mb-1 uppercase tracking-wider">Key concepts</p>
                            <p className="text-sm text-text-primary">{skill.key_concepts}</p>
                        </div>

                        <div className="mt-1">
                            <p className="text-xs font-semibold text-text-muted mb-1 uppercase tracking-wider">Recommended learning method</p>
                            <p className="text-sm text-text-primary">{skill.recommended_learning_method}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-5">
                <p className="text-sm font-bold text-blue-800 mb-2">Overall Readiness</p>
                <p className="text-sm text-text-primary">{overallReadiness}</p>
            </div>

            <div>
                <p className="text-sm font-bold text-text-primary mb-3">Preparation Tips</p>
                <ul className="flex flex-col gap-2.5">
                    {(preparationTips || []).map((tip, i) => (
                        <li key={i} className="text-sm text-text-muted flex gap-2">
                            <span className="text-accent font-bold">✓</span>
                            {tip}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default SkillGapPanel

