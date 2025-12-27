import { LayoutGrid, Star, Tag } from 'lucide-react';

const Sidebar = ({ activeFilter, onFilterChange }) => {
    const colors = [
        { value: '#3b82f6', label: 'Blue' },
        { value: '#8b5cf6', label: 'Purple' },
        { value: '#10b981', label: 'Green' },
        { value: '#f59e0b', label: 'Orange' },
        { value: '#ef4444', label: 'Red' },
    ];

    return (
        <aside className="glass w-full md:w-64 flex-shrink-0 rounded-xl p-4 h-fit md:h-[calc(100vh-8rem)] flex flex-col gap-6">
            <div>
                <h2 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4 px-2">
                    Menu
                </h2>
                <nav className="space-y-1">
                    <button
                        onClick={() => onFilterChange('all')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${activeFilter === 'all' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                    >
                        <LayoutGrid size={18} />
                        <span className="font-medium">All Notes</span>
                    </button>
                    <button
                        onClick={() => onFilterChange('favorites')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${activeFilter === 'favorites' ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                    >
                        <Star size={18} />
                        <span className="font-medium">Favorites</span>
                    </button>
                </nav>
            </div>

            <div>
                <h2 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-4 px-2">
                    Tags
                </h2>
                <nav className="space-y-1">
                    {colors.map((color) => (
                        <button
                            key={color.value}
                            onClick={() => onFilterChange(color.value)}
                            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${activeFilter === color.value ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                        >
                            <Tag size={16} style={{ color: color.value }} />
                            <span className="font-medium">{color.label}</span>
                        </button>
                    ))}
                </nav>
            </div>
        </aside>
    );
};

export default Sidebar;
