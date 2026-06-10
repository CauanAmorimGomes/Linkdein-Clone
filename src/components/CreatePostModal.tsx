import { useState } from 'react';
import { X, Image, Video, Calendar, MoreHorizontal } from 'lucide-react';
import { User } from '../types';

interface CreatePostModalProps {
  currentUser: User;
  onClose: () => void;
  onSubmit: (content: string, imageURL?: string) => void;
}

export default function CreatePostModal({ currentUser, onClose, onSubmit }: CreatePostModalProps) {
  const [content, setContent] = useState('');
  const [imageURL, setImageURL] = useState('');
  const [showImageInput, setShowImageInput] = useState(false);

  const handleSubmit = () => {
    if (content.trim()) {
      onSubmit(content, imageURL || undefined);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Criar publicação</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:bg-gray-100 p-2 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <img
              src={currentUser.photoURL}
              alt={currentUser.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <h3 className="font-semibold text-gray-900">{currentUser.name}</h3>
              <button className="text-xs text-gray-600 bg-white border border-gray-300 px-3 py-1 rounded-full hover:bg-gray-50 mt-1">
                Qualquer pessoa
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Sobre o que você quer falar?"
            className="w-full min-h-[200px] text-gray-900 resize-none focus:outline-none"
            autoFocus
          />

          {showImageInput && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL da Imagem
              </label>
              <input
                type="text"
                value={imageURL}
                onChange={(e) => setImageURL(e.target.value)}
                placeholder="Cole a URL da imagem aqui"
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#0A66C2]"
              />
              {imageURL && (
                <div className="mt-3">
                  <img
                    src={imageURL}
                    alt="Preview"
                    className="w-full rounded border border-gray-200"
                    onError={() => setImageURL('')}
                  />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowImageInput(!showImageInput)}
                className={`p-2 rounded hover:bg-gray-100 transition-colors ${
                  showImageInput ? 'bg-gray-100' : ''
                }`}
                title="Adicionar imagem"
              >
                <Image className="w-5 h-5 text-gray-600" />
              </button>
              <button
                className="p-2 rounded hover:bg-gray-100 transition-colors"
                title="Adicionar vídeo"
              >
                <Video className="w-5 h-5 text-gray-600" />
              </button>
              <button
                className="p-2 rounded hover:bg-gray-100 transition-colors"
                title="Criar evento"
              >
                <Calendar className="w-5 h-5 text-gray-600" />
              </button>
              <button
                className="p-2 rounded hover:bg-gray-100 transition-colors"
                title="Mais opções"
              >
                <MoreHorizontal className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <button
              onClick={handleSubmit}
              disabled={!content.trim()}
              className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                content.trim()
                  ? 'bg-[#0A66C2] text-white hover:bg-[#004182]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              Publicar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
