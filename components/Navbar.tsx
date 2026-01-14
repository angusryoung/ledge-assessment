interface NavbarProps {
    onRefetch: () => void;
}

export default function Navbar({ onRefetch }: NavbarProps) {
    return (
        <nav className="bg-[rgba(255,255,255,0.05)] border-b border-[rgba(255,255,255,0.1)] p-6">
            <div className="max-w-7xl mx-auto flex justify-center">
                <button
                    onClick={onRefetch}
                    className="px-6 py-3 bg-[hsl(201,33%,88%)] text-black font-semibold rounded-lg transition-all duration-300 hover:bg-[hsl(201,33%,68%)] border border-[rgba(255,255,255,0.05)]"
                >
                    Refetch
                </button>
            </div>
        </nav>
    );
}
