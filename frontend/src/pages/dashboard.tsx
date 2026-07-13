import { useLocation } from 'react-router-dom'
import mockData from '../mock/sampleResponse.json'
import { ResourceType, RoadmapResponse } from '../types'
import SummaryCard from '../components/roadmap/SummaryCard'
import Tabs from '../components/ui/Tabs'
import LearningRoadmap from '../components/roadmap/LearningRoadmap'
import ResourceList from '../components/roadmap/ResourceList'
import ProjectCards from '../components/roadmap/ProjectCards'
import SkillGapPanel from '../components/roadmap/SkillGapPanel'
import ChatWidget from '../components/chat/ChatWidget'
import Navbar from '../components/layout/Navbar'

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

interface DashboardLocationState {
    roadmap?: RoadmapResponse
}

function Dashboard() {
    const location = useLocation()
    const state = location.state as DashboardLocationState | undefined

    const data: RoadmapResponse = state?.roadmap ?? (mockData as RoadmapResponse)
    const isMockFallback = !state?.roadmap


    return (
        <div className="min-h-screen bg-bg-base flex flex-col text-text-primary">
            <Navbar />
            <div className="flex-1 px-4 py-10">
                <div className="max-w-4xl mx-auto flex flex-col gap-8">
                    {isMockFallback && (
                        <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                            Showing sample data — no live result was passed to this page.
                        </div>
                    )}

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
                                    resources={data.all_resources}
                                    filterType={resourceType}
                                />
                            )
                        }

                        return null
                    }}
                </Tabs>
            </div>
            </div>
            <ChatWidget roadmap={data} />
        </div>
    )
}


export default Dashboard