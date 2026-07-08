import mockData from '../mock/sampleResponse.json'
import { RoadmapResponse } from '../types'
import SummaryCard from '../components/roadmap/summaryCard'
import Tabs from '../components/ui/Tabs'
import LearningRoadmap from '../components/roadmap/LearningRoadmap'

const TAB_NAMES = [
    'Overview',
    'Official',
    'GitHub',
    'YouTube',
    'Research Papers',
    'Projects',
    'Skill Gap',
]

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