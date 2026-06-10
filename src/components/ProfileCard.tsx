import { User } from '../types';
import { Bookmark } from 'lucide-react';

interface ProfileCardProps {
  user: User;
  onViewProfile: () => void;
}

export default function ProfileCard({ user, onViewProfile }: ProfileCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Cover Image */}
      <div 
        className="h-16 bg-gradient-to-r from-blue-400 to-blue-600"
        style={user.coverURL ? { backgroundImage: `url(${user.coverURL})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
      />
      
      {/* Profile Info */}
      <div className="px-4 pb-4 text-center -mt-8">
        <img
          src={user.photoURL}
          alt={user.name}
          className="w-16 h-16 rounded-full border-2 border-white mx-auto mb-2"
        />
        <button 
          onClick={onViewProfile}
          className="font-semibold text-gray-900 hover:underline text-sm"
        >
          {user.name}
        </button>
        <p className="text-xs text-gray-600 mt-1 line-clamp-2">
          {user.headline}
        </p>
      </div>

      <div className="border-t border-gray-200 px-4 py-3">
        <div className="flex justify-between text-xs">
          <span className="text-gray-600">Conexões</span>
          <span className="text-[#0A66C2] font-semibold">{user.connections}</span>
        </div>
        <div className="mt-2 text-xs text-gray-600">
          Expanda sua rede
        </div>
      </div>

      <div className="border-t border-gray-200 px-4 py-3 hover:bg-gray-50 cursor-pointer">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Bookmark className="w-4 h-4" />
          <span>Meus itens</span>
        </div>
      </div>
    </div>
  );
}
