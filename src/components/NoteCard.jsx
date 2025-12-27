import { motion } from 'framer-motion';
import { Trash2, Edit2, Star } from 'lucide-react';

const noteVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
    hover: { y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)" }
};

const NoteCard = ({ note, onDelete, onEdit, onToggleFavorite }) => {
    return (
        <motion.div
            layout
            variants={noteVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            whileHover="hover"
            className="glass p-6 rounded-xl relative group flex flex-col h-64"
            style={{
                borderTop: `4px solid ${note.color || '#3b82f6'}`
            }}
        >
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-100 truncate w-full pr-2">
                    {note.title}
                </h3>
                <div className="flex items-center gap-2">
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(note.id);
                        }}
                        className={`transition-colors ${note.isFavorite ? 'text-yellow-400' : 'text-gray-600 hover:text-yellow-400'}`}
                    >
                        <Star size={18} fill={note.isFavorite ? "currentColor" : "none"} />
                    </button>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                        {new Date(note.createdAt).toLocaleDateString()}
                    </span>
                </div>
            </div>

            <p className="text-gray-400 text-sm overflow-hidden flex-grow line-clamp-6 leading-relaxed">
                {note.content}
            </p>

            <div className="flex justify-end gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={() => onEdit(note)}
                    className="btn-icon rounded-lg hover:bg-blue-500/20 hover:text-blue-400"
                >
                    <Edit2 size={16} />
                </button>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(note.id);
                    }}
                    className="btn-icon rounded-lg hover:bg-red-500/20 hover:text-red-400"
                >
                    <Trash2 size={16} />
                </button>
            </div>
        </motion.div>
    );
};

export default NoteCard;
