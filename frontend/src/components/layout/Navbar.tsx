import { useNavigate } from 'react-router-dom'

function Navbar() {
    const navigate = useNavigate()

    return (
        <div className="border-b border-border-subtle bg-accent-dark sticky top-0 z-40">
            <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
                <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="text-white font-bold text-lg tracking-tight hover:text-accent transition-colors"
                >
                    DevCompass <span className="text-accent">AI</span>
                </button>

                <button
                    type="button"
                    onClick={() => navigate('/')}
                    className="px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-accent text-white
                     hover:bg-accent/90 transition-colors"
                >
                    New Search
                </button>
            </div>
        </div>
    )
}

export default Navbar
