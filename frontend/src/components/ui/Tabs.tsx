import { useState, ReactNode } from 'react'

interface TabsProps {
    tabs: string[]
    children: (activeTab: string) => ReactNode
    defaultTab?: string
}

function Tabs({ tabs, children, defaultTab }: TabsProps) {
    const [activeTab, setActiveTab] = useState(defaultTab ?? tabs[0])

    return (
        <div>
            <div className="flex flex-wrap gap-1 border-b border-border-subtle mb-6">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px
              ${activeTab === tab
                                ? 'text-accent border-accent font-semibold'
                                : 'text-text-muted border-transparent hover:text-text-primary'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div>{children(activeTab)}</div>
        </div>
    )
}

export default Tabs
