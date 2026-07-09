import mockData from '../mock/sampleResponse.json'
import { ResourceType, RoadmapResponse } from '../types'
import SummaryCard from '../components/roadmap/SummaryCard'
import Tabs from '../components/ui/Tabs'
import LearningRoadmap from '../components/roadmap/LearningRoadmap'
import ResourceList from '../components/roadmap/ResourceList'
import ProjectCards from '../components/roadmap/ProjectCards'
import SkillGapPanel from '../components/roadmap/SkillGapPanel'

const TAB_NAMES = [
    'Overview',
    'Official',
    'GitHub',
    'YouTube',
    'Research Papers',
    'Projects',
    'Skill Gap',
]

const RESOURCE_TAB_TYPES: Record<string, ResourceType> = {
    Official: 'official',
    GitHub: 'github',
    YouTube: 'youtube',
    'Research Papers': 'paper',
}

function Dashboard() {
    const data = mockData as RoadmapResponse

    return (
        <div className="min-h-screen bg-slate-950 px-4 py-10">
            <div className="max-w-4xl mx-auto flex flex-col gap-8">
                <SummaryCard data={data} />

                <Tabs tabs={TAB_NAMES}>
                    {(activeTab) => {
                        if (activeTab === 'Overview') {
                            return <LearningRoadmap stages={data.learning_path} />
                        }

                        if (activeTab === 'Projects') {
                            return <ProjectCards projects={data.projects} />
                        }

                        if (activeTab === 'Skill Gap') {
                            return (
                                <SkillGapPanel
                                    skillGap={data.skill_gap}
                                    overallReadiness={data.overall_readiness}
                                    preparationTips={data.preparation_tips}
                                />
                            )
                        }
                        const resourceType = RESOURCE_TAB_TYPES[activeTab]
                        if (resourceType) {
                            return (
                                <ResourceList
                                    resources={data.recommended_resources}
                                    filterType={resourceType}
                                />
                            )
                        }
                        return (
                            <div className="text-slate-400 text-sm">
                                {activeTab} content — placeholder, real component comes in a later task.
                            </div>
                        )
                    }}
                </Tabs>
            </div>
        </div>
    )
}

export default Dashboard