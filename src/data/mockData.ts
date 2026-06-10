import { User, Post } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Ana Silva',
    headline: 'Desenvolvedora Full Stack | React | Node.js',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
    coverURL: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=1200&h=300&fit=crop',
    email: 'ana.silva@email.com',
    location: 'São Paulo, Brasil',
    about: 'Desenvolvedora apaixonada por tecnologia com 5 anos de experiência em desenvolvimento web.',
    connections: 523
  },
  {
    id: '2',
    name: 'Carlos Mendes',
    headline: 'Product Manager | Tech Innovation',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
    email: 'carlos.mendes@email.com',
    location: 'Rio de Janeiro, Brasil',
    about: 'Transformando ideias em produtos digitais de sucesso.',
    connections: 892
  },
  {
    id: '3',
    name: 'Juliana Costa',
    headline: 'UX/UI Designer | Design Thinking',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana',
    email: 'juliana.costa@email.com',
    location: 'Belo Horizonte, Brasil',
    about: 'Criando experiências digitais memoráveis.',
    connections: 654
  },
  {
    id: '4',
    name: 'Roberto Oliveira',
    headline: 'CEO & Founder | Startup Mentor',
    photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto',
    email: 'roberto.oliveira@email.com',
    location: 'São Paulo, Brasil',
    about: 'Empreendedor serial e mentor de startups.',
    connections: 1245
  }
];

export const mockPosts: Post[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Ana Silva',
    userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
    userHeadline: 'Desenvolvedora Full Stack | React | Node.js',
    content: 'Acabei de lançar meu novo projeto open source! 🚀\n\nUma biblioteca React para criação de dashboards interativos. Feedback é sempre bem-vindo!\n\n#React #OpenSource #WebDevelopment',
    imageURL: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop',
    timestamp: Date.now() - 2 * 60 * 60 * 1000,
    likes: ['2', '3', '4'],
    comments: [
      {
        id: 'c1',
        userId: '2',
        userName: 'Carlos Mendes',
        userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
        content: 'Parabéns Ana! Projeto incrível, vou testar na minha equipe.',
        timestamp: Date.now() - 1 * 60 * 60 * 1000
      },
      {
        id: 'c2',
        userId: '3',
        userName: 'Juliana Costa',
        userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana',
        content: 'Adorei a UI! Muito intuitiva 👏',
        timestamp: Date.now() - 30 * 60 * 1000
      }
    ]
  },
  {
    id: '2',
    userId: '2',
    userName: 'Carlos Mendes',
    userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
    userHeadline: 'Product Manager | Tech Innovation',
    content: '5 lições que aprendi liderando equipes de produto:\n\n1. Sempre ouça seus usuários\n2. Dados são seus melhores amigos\n3. Falhe rápido, aprenda mais rápido\n4. Comunicação clara é essencial\n5. Celebre pequenas vitórias\n\nO que você adicionaria a essa lista?\n\n#ProductManagement #Leadership #Tech',
    timestamp: Date.now() - 5 * 60 * 60 * 1000,
    likes: ['1', '3'],
    comments: [
      {
        id: 'c3',
        userId: '4',
        userName: 'Roberto Oliveira',
        userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto',
        content: 'Excelente lista! Adicionaria: "Sempre tenha um norte claro (visão de produto)"',
        timestamp: Date.now() - 4 * 60 * 60 * 1000
      }
    ]
  },
  {
    id: '3',
    userId: '3',
    userName: 'Juliana Costa',
    userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Juliana',
    userHeadline: 'UX/UI Designer | Design Thinking',
    content: 'Design não é apenas sobre fazer as coisas bonitas. É sobre resolver problemas de forma elegante. ✨\n\nCompartilho hoje um case study do meu último projeto: redesign completo de um app de finanças que aumentou o engajamento em 85%.\n\n#UXDesign #UIDesign #CaseStudy',
    imageURL: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=400&fit=crop',
    timestamp: Date.now() - 8 * 60 * 60 * 1000,
    likes: ['1', '2', '4'],
    comments: []
  },
  {
    id: '4',
    userId: '4',
    userName: 'Roberto Oliveira',
    userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Roberto',
    userHeadline: 'CEO & Founder | Startup Mentor',
    content: 'Estamos contratando! 🎯\n\nBuscamos desenvolvedores Full Stack apaixonados por inovação para se juntar ao nosso time.\n\nSe você quer fazer parte de uma startup em crescimento acelerado, mande seu currículo!\n\n#Hiring #TechJobs #Startup',
    timestamp: Date.now() - 12 * 60 * 60 * 1000,
    likes: ['1'],
    comments: [
      {
        id: 'c4',
        userId: '1',
        userName: 'Ana Silva',
        userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
        content: 'Interessante! Quais tecnologias vocês usam?',
        timestamp: Date.now() - 11 * 60 * 60 * 1000
      }
    ]
  },
  {
    id: '5',
    userId: '1',
    userName: 'Ana Silva',
    userPhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ana',
    userHeadline: 'Desenvolvedora Full Stack | React | Node.js',
    content: 'Participei hoje de uma conferência incrível sobre o futuro da IA no desenvolvimento web. 🤖\n\nPrincipais takeaways:\n- AI-assisted coding está revolucionando nossa produtividade\n- Ética em IA é mais importante do que nunca\n- O desenvolvedor do futuro precisa entender de IA\n\n#AI #WebDev #TechConference',
    timestamp: Date.now() - 24 * 60 * 60 * 1000,
    likes: ['2', '3'],
    comments: []
  }
];

export const currentUser = mockUsers[0];
