import { MapPin, Briefcase, GraduationCap, Edit2, X } from 'lucide-react';
import { User } from '../types';

interface UserProfileProps {
  user: User;
  isOwnProfile: boolean;
  onClose: () => void;
}

export default function UserProfile({ user, isOwnProfile, onClose }: UserProfileProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-gray-100 rounded-lg w-full max-w-4xl my-8">
        {/* Header */}
        <div className="bg-white rounded-t-lg relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white text-gray-500 hover:bg-gray-100 p-2 rounded-full transition-colors shadow-md"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Cover Image */}
          <div 
            className="h-48 bg-gradient-to-r from-blue-400 to-blue-600 rounded-t-lg"
            style={user.coverURL ? { backgroundImage: `url(${user.coverURL})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
          />

          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-16 mb-4">
              <img
                src={user.photoURL}
                alt={user.name}
                className="w-32 h-32 rounded-full border-4 border-white"
              />
              {isOwnProfile && (
                <button className="bg-white border border-gray-300 px-4 py-2 rounded-full font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                  Editar perfil
                </button>
              )}
            </div>

            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                  <p className="text-lg text-gray-700 mt-1">{user.headline}</p>
                </div>
              </div>

              {user.location && (
                <div className="flex items-center gap-2 text-gray-600 mt-3">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{user.location}</span>
                </div>
              )}

              {user.connections && (
                <div className="mt-3">
                  <button className="text-sm text-[#0A66C2] font-semibold hover:underline">
                    {user.connections} conexões
                  </button>
                </div>
              )}

              {!isOwnProfile && (
                <div className="flex gap-2 mt-4">
                  <button className="bg-[#0A66C2] text-white px-6 py-2 rounded-full font-semibold hover:bg-[#004182] transition-colors">
                    Conectar
                  </button>
                  <button className="bg-white border border-[#0A66C2] text-[#0A66C2] px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition-colors">
                    Mensagem
                  </button>
                  <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-full font-semibold hover:bg-gray-50 transition-colors">
                    Mais
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* About Section */}
        {user.about && (
          <div className="bg-white rounded-lg mt-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Sobre</h2>
              {isOwnProfile && (
                <button className="text-gray-500 hover:bg-gray-100 p-2 rounded-full transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
              )}
            </div>
            <p className="text-gray-700 leading-relaxed">{user.about}</p>
          </div>
        )}

        {/* Experience Section */}
        <div className="bg-white rounded-lg mt-2 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Experiência</h2>
            {isOwnProfile && (
              <button className="text-gray-500 hover:bg-gray-100 p-2 rounded-full transition-colors">
                <Edit2 className="w-4 h-4" />
              </button>
            )}
          </div>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                <Briefcase className="w-6 h-6 text-gray-500" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Desenvolvedor Full Stack</h3>
                <p className="text-sm text-gray-600">Tech Company · Tempo integral</p>
                <p className="text-sm text-gray-500 mt-1">jan 2020 - Atual · 4 anos</p>
                <p className="text-sm text-gray-500">{user.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="bg-white rounded-lg mt-2 p-6 rounded-b-lg">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Formação acadêmica</h2>
            {isOwnProfile && (
              <button className="text-gray-500 hover:bg-gray-100 p-2 rounded-full transition-colors">
                <Edit2 className="w-4 h-4" />
              </button>
            )}
          </div>
          
          <div className="flex gap-3">
            <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
              <GraduationCap className="w-6 h-6 text-gray-500" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Universidade Federal</h3>
              <p className="text-sm text-gray-600">Bacharelado em Ciência da Computação</p>
              <p className="text-sm text-gray-500 mt-1">2016 - 2020</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
