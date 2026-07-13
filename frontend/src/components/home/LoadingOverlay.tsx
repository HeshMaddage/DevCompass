import { useEffect, useState } from 'react'

const MESSAGES = [
    'Understanding topic...',
    'Planning search strategy...',
    'Searching GitHub...',
    'Searching YouTube...',
    'Collecting research papers...',
    'Generating your learning roadmap...',
]

function LoadingOverlay() {
    const [index, setIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % MESSAGES.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-bg-base px-4">
            <div className="w-10 h-10 border-2 border-border-subtle border-t-accent rounded-full animate-spin" />
            <p className="text-text-primary mt-6 text-sm font-semibold">{MESSAGES[index]}</p>
            <p className="text-text-muted mt-2 text-xs">This can take up to 30 seconds.</p>
        </div>
    )
}

export default LoadingOverlay
