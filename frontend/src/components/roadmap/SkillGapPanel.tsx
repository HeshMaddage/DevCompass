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
                        className="rounded-xl border border-slate-800 bg-slate-900 p-5 flex flex-col gap-2"
                    >
                        <h3 className="text-white font-medium">{skill.skill_name}</h3>
                        <p className="text-sm text-slate-400">{skill.why_it_matters}</p>

                        <div className="grid sm:grid-cols-2 gap-3 mt-2">
                            <div>
                                <p className="text-xs font-medium text-slate-500 mb-1">Key concepts</p>
                                <p className="text-sm text-slate-300">{skill.key_concepts}</p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-slate-500 mb-1">Prep time</p>
                                <p className="text-sm text-slate-300">{skill.preparation_time}</p>
                            </div>
                        </div>

                        <div className="mt-1">
                            <p className="text-xs font-medium text-slate-500 mb-1">Recommended learning method</p>
                            <p className="text-sm text-slate-300">{skill.recommended_learning_method}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border border-blue-900 bg-blue-950/40 p-5">
                <p className="text-sm font-medium text-blue-300 mb-2">Overall Readiness</p>
                <p className="text-sm text-slate-300">{overallReadiness}</p>
            </div>

            <div>
                <p className="text-sm font-medium text-slate-300 mb-2">Preparation Tips</p>
                <ul className="flex flex-col gap-2">
                    {(preparationTips || []).map((tip, i) => (
                        <li key={i} className="text-sm text-slate-400 flex gap-2">
                            <span className="text-slate-600">✓</span>
                            {tip}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default SkillGapPanel

