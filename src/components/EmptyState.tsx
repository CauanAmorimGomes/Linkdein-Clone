import { FileText } from 'lucide-react';

interface EmptyStateProps {
  onCreatePost: () => void;
}

export default function EmptyState({ onCreatePost }: EmptyStateProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
      <div className="max-w-md mx-auto">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FileText className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Nenhuma publicação ainda
        </h3>
        <p className="text-gray-600 mb-6">
          Seja o primeiro a compartilhar algo com sua rede!
        </p>
        <button
          onClick={onCreatePost}
          className="bg-[#0A66C2] text-white px-6 py-2.5 rounded-full font-semibold hover:bg-[#004182] transition-colors"
        >
          Criar sua primeira publicação
        </button>
      </div>
    </div>
  );
}
