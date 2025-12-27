import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search } from 'lucide-react';
import NoteCard from './components/NoteCard';
import Modal from './components/Modal';
import Sidebar from './components/Sidebar';

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('interactive-notes');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentNote, setCurrentNote] = useState(null);

  useEffect(() => {
    localStorage.setItem('interactive-notes', JSON.stringify(notes));
  }, [notes]);

  const handleSave = (noteData) => {
    if (currentNote) {
      setNotes(notes.map(n => n.id === currentNote.id ? { ...noteData, id: currentNote.id, createdAt: n.createdAt } : n));
    } else {
      const newNote = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        ...noteData
      };
      setNotes([newNote, ...notes]);
      setFilter('all'); // Reset filter to show new note
    }
    setCurrentNote(null);
  };

  const handleDelete = (id) => {
    setNotes(notes.filter(n => n.id !== id));
  };

  const handleToggleFavorite = (id) => {
    setNotes(notes.map(n => n.id === id ? { ...n, isFavorite: !n.isFavorite } : n));
  };

  const handleEdit = (note) => {
    setCurrentNote(note);
    setIsModalOpen(true);
  };

  const openNewNoteModal = () => {
    setCurrentNote(null);
    setIsModalOpen(true);
  };

  const filteredNotes = notes.filter(note => {
    if (filter === 'favorites') return note.isFavorite;
    const matchesFilter = filter === 'all' || note.color === filter;
    const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
      <Sidebar activeFilter={filter} onFilterChange={setFilter} />

      <div className="flex-1">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              My Ideas
            </h1>
            <p className="text-gray-400 mt-1">Capture, organize, and realize your thoughts.</p>
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <div className="relative group w-full md:w-auto">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-500 group-focus-within:text-blue-400 transition-colors">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Search notes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-full md:w-64 transition-all"
              />
            </div>

            <button
              onClick={openNewNoteModal}
              className="btn btn-primary flex items-center gap-2 shadow-lg shadow-blue-500/20 whitespace-nowrap"
            >
              <Plus size={20} />
              <span>New Note</span>
            </button>
          </div>
        </header>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode='popLayout'>
            {filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={handleDelete}
                onEdit={handleEdit}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </AnimatePresence>

          {filteredNotes.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <div className="inline-block p-6 rounded-full bg-slate-800/50 mb-4 text-slate-600">
                <Search size={48} />
              </div>
              <h3 className="text-xl font-medium text-slate-400">No notes found</h3>
              <p className="text-slate-500 mt-2">
                {notes.length === 0 ? "Create your first idea note to get started." : "Try adjusting your filters or search."}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        initialData={currentNote}
      />
    </div>
  );
}

export default App;
