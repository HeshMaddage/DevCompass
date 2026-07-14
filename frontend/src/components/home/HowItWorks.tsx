function HowItWorks() {
    return (
        <div className="w-full max-w-4xl mt-24">
            <h2 className="text-2xl font-bold text-text-primary text-center mb-10">
                How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Step 1 */}
                <div className="rounded-xl border border-border-subtle bg-bg-surface p-6 flex flex-col gap-4 text-left">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-text-primary font-bold text-lg mb-1">
                            1. Search a topic
                        </h3>
                        <p className="text-text-muted text-sm leading-relaxed">
                            Type any AI technology you want to learn — LangGraph, CrewAI, PyTorch, and more.
                        </p>
                    </div>
                </div>

                {/* Step 2 */}
                <div className="rounded-xl border border-border-subtle bg-bg-surface p-6 flex flex-col gap-4 text-left">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-.877a.5.5 0 0 1 0-.972l6.135-.877A2 2 0 0 0 9.937 9.937l.877-6.135a.5.5 0 0 1 .972 0l.877 6.135a2 2 0 0 0 1.438 1.438l6.135.877a.5.5 0 0 1 0 .972l-6.135.877a2 2 0 0 0-1.438 1.438l-.877 6.135a.5.5 0 0 1-.972 0z" />
                            <path d="M20 3v4M22 5h-4M4 3v4M6 5H2" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-text-primary font-bold text-lg mb-1">
                            2. AI curates resources
                        </h3>
                        <p className="text-text-muted text-sm leading-relaxed">
                            We gather and rank the best official docs, GitHub repos, videos, and papers for you.
                        </p>
                    </div>
                </div>

                {/* Step 3 */}
                <div className="rounded-xl border border-border-subtle bg-bg-surface p-6 flex flex-col gap-4 text-left">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0">
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="6" cy="19" r="3" />
                            <circle cx="18" cy="5" r="3" />
                            <path d="M6 16V9a4 4 0 0 1 4-4h5" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-text-primary font-bold text-lg mb-1">
                            3. Follow your roadmap
                        </h3>
                        <p className="text-text-muted text-sm leading-relaxed">
                            Get a structured learning path, hands-on projects, and a built-in assistant to ask questions.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HowItWorks
