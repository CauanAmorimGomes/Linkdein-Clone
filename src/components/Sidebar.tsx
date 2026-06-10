import { Info } from 'lucide-react';

export default function Sidebar() {
  const news = [
    { title: 'IA transforma mercado de trabalho', readers: '2.154 leitores' },
    { title: 'Startups recebem novos investimentos', readers: '1.832 leitores' },
    { title: 'Tech Summit 2026 anuncia palestrantes', readers: '1.421 leitores' },
    { title: 'Remote work: tendências para 2026', readers: '1.103 leitores' },
    { title: 'Novas políticas de dados no Brasil', readers: '892 leitores' },
  ];

  return (
    <div className="space-y-2">
      {/* LinkedIn News */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">LinkedIn Notícias</h2>
          <Info className="w-4 h-4 text-gray-500" />
        </div>
        
        <div className="space-y-3">
          {news.map((item, index) => (
            <button
              key={index}
              className="block text-left hover:bg-gray-50 -mx-2 px-2 py-1 rounded transition-colors w-full"
            >
              <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{item.readers}</p>
            </button>
          ))}
        </div>

        <button className="text-sm text-gray-600 hover:text-[#0A66C2] font-semibold mt-3">
          Mostrar mais →
        </button>
      </div>

      {/* Ad */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 text-center">
        <p className="text-xs text-gray-500 mb-2">Anúncio</p>
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded">
          <h3 className="font-semibold text-gray-900 mb-2">Impulsione sua carreira</h3>
          <p className="text-sm text-gray-600">
            Descubra as melhores oportunidades para você
          </p>
        </div>
      </div>
    </div>
  );
}
