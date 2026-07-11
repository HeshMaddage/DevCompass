import axios from 'axios'
import { RoadmapResponse, Project, SkillGapItem } from '../types'

const WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL as string

/**
 * Raw n8n output wraps the result in an array and stores `projects` and
 * `skill_gap_analysis` as keyed objects (e.g. { Beginner: {...}, Intermediate: {...} })
 * instead of arrays. This converts that raw shape into the RoadmapResponse
 * type used by every component in the app.
 */
function normalizeRoadmap(raw: unknown): RoadmapResponse {
    const data = (Array.isArray(raw) ? raw[0] : raw) as Record<string, any>

    const projects: Project[] = Object.entries(data.projects).map(
        ([level, p]: [string, any]) => ({ level: level as Project['level'], ...p })
    )

    const { overall_readiness, preparation_tips, ...skillEntries } = data.skill_gap_analysis
    const skill_gap: SkillGapItem[] = Object.entries(skillEntries).map(
        ([skill_name, s]: [string, any]) => ({ skill_name, ...s })
    )

    return {
        topic: data.topic,
        difficulty: data.difficulty,
        total_learning_time: data.total_learning_time,
        prerequisites: data.prerequisites,
        learning_path: data.learning_path,
        recommended_resources: data.recommended_resources,
        learning_tips: data.learning_tips,
        projects,
        skill_gap,
        overall_readiness,
        preparation_tips,
    }
}

export class RoadmapFetchError extends Error {
    constructor(message: string) {
        super(message)
        this.name = 'RoadmapFetchError'
    }
}

export async function fetchRoadmap(topic: string): Promise<RoadmapResponse> {
    if (!WEBHOOK_URL) {
        throw new RoadmapFetchError(
            'Missing VITE_N8N_WEBHOOK_URL — check your .env file.'
        )
    }

    try {
        const response = await axios.post(WEBHOOK_URL, { topic }, { timeout: 60000 })
        return normalizeRoadmap(response.data)
    } catch (err) {
        if (axios.isAxiosError(err)) {
            if (err.code === 'ECONNABORTED') {
                throw new RoadmapFetchError('The request took too long. Please try again.')
            }
            if (err.response?.status === 400) {
                throw new RoadmapFetchError(
                    'That topic doesn\'t look AI-related. Try a technology like LangGraph, CrewAI, or PyTorch.'
                )
            }
            throw new RoadmapFetchError('Could not reach the server. Please try again shortly.')
        }
        throw new RoadmapFetchError('Something went wrong while generating your roadmap.')
    }
}
