import axios from 'axios'
import { RoadmapResponse, ChatMessage } from '../types'


const CHAT_ENDPOINT = '/api/chat'

function buildRoadmapSummary(roadmap: RoadmapResponse): string {
    const stageTitles = roadmap.learning_path.map((s) => `${s.stage}. ${s.title}`).join('; ')
    const projectTitles = roadmap.projects.map((p) => `${p.level}: ${p.title}`).join('; ')

    return [
        `Difficulty: ${roadmap.difficulty}, Total time: ${roadmap.total_learning_time}`,
        `Prerequisites: ${roadmap.prerequisites.join(', ')}`,
        `Learning stages: ${stageTitles}`,
        `Projects: ${projectTitles}`,
    ].join('\n')
}

export async function sendChatMessage(
    roadmap: RoadmapResponse,
    message: string,
    history: ChatMessage[]
): Promise<string> {
    const response = await axios.post(CHAT_ENDPOINT, {
        topic: roadmap.topic,
        roadmap_summary: buildRoadmapSummary(roadmap),
        message,
        history,
    })

    return response.data.reply
}
