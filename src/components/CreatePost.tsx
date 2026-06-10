import { Image, Video, Calendar, FileText } from 'lucide-react';
import { User } from '../types';

interface CreatePostProps {
  currentUser: User;
  onOpenModal: () => void;
}

export default function CreatePost({ currentUser, onOpenModal }: CreatePostProps) {
  const actions = [
    { icon: Image, label: 'Foto', color: 'text-blue-500' },
    { icon: Video, label: 'Vídeo', color: 'text-green-500' },
    { icon: Calendar, label: 'Evento', color: 'text-orange-500' },
    { icon: FileText, label: 'Escrever artigo', color: 'text-red-500' },
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex items-center gap-3 mb-4">
        <img
          src={currentUser.photoURL}
          alt={currentUser.name}
          className="w-12 h-12 rounded-full"
        />
        <button
          onClick={onOpenModal}
          className="flex-1 text-left px-4 py-3 border border-gray-300 rounded-full text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Começar uma publicação
        </button>
      </div>

      <div className="flex items-center justify-between">
        {actions.map(({ icon: Icon, label, color }) => (
          <button
            key={label}
            onClick={onOpenModal}
            className="flex items-center gap-2 px-3 py-2 hover:bg-gray-50 rounded transition-colors"
          >
            <Icon className={`w-5 h-5 ${color}`} />
            <span className="text-sm text-gray-600 font-medium hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
