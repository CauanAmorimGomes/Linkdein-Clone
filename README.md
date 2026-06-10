# LinkedIn Clone

Um clone funcional do LinkedIn desenvolvido com React, TypeScript e Firebase.

## 🚀 Funcionalidades

- **Feed de Posts**: Visualize e interaja com publicações da sua rede
- **Criar Posts**: Publique conteúdo com texto e imagens
- **Curtidas**: Dê "Recomendar" em posts que você gosta
- **Comentários**: Comente e interaja com publicações
- **Perfil de Usuário**: Visualize informações completas do perfil
- **Interface Responsiva**: Design adaptável para todos os dispositivos

## 🛠️ Tecnologias

- **React 19** - Biblioteca JavaScript para interfaces
- **TypeScript** - Tipagem estática para JavaScript
- **Tailwind CSS** - Framework CSS utilitário
- **Firebase** - Backend e autenticação (configurado)
- **Lucide React** - Ícones modernos
- **date-fns** - Manipulação de datas
- **Vite** - Build tool e dev server

## 📦 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Header.tsx      # Barra de navegação superior
│   ├── ProfileCard.tsx # Card do perfil na sidebar
│   ├── CreatePost.tsx  # Widget para criar posts
│   ├── PostCard.tsx    # Card individual de post
│   ├── CreatePostModal.tsx # Modal de criação de posts
│   ├── UserProfile.tsx # Perfil completo do usuário
│   └── Sidebar.tsx     # Sidebar com notícias
├── data/               # Dados mockados
│   └── mockData.ts     # Usuários e posts de exemplo
├── types/              # Definições TypeScript
│   └── index.ts        # Tipos e interfaces
├── config/             # Configurações
│   └── firebase.ts     # Configuração Firebase
├── App.tsx             # Componente principal
└── main.tsx            # Entry point

## 🎯 Características Principais

### Feed Interativo
- Posts ordenados por data (mais recentes primeiro)
- Sistema de likes/recomendações
- Sistema de comentários em tempo real
- Preview de imagens nas publicações

### Perfil de Usuário
- Informações profissionais completas
- Foto de perfil e capa
- Seção sobre, experiência e formação
- Contador de conexões

### Criação de Conteúdo
- Editor de posts com suporte a texto
- Upload de imagens via URL
- Preview em tempo real
- Validação de conteúdo

### Interface Moderna
- Design inspirado no LinkedIn
- Cores e tipografia profissional
- Animações suaves
- Feedback visual para interações

## 🔧 Configuração do Firebase

Para usar com dados reais, atualize o arquivo `src/config/firebase.ts` com suas credenciais:

```typescript
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_AUTH_DOMAIN",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_STORAGE_BUCKET",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID",
  appId: "SEU_APP_ID"
};
```

## 💡 Próximas Funcionalidades

- [ ] Autenticação com Firebase Auth
- [ ] Persistência de dados com Firestore
- [ ] Upload real de imagens
- [ ] Sistema de mensagens
- [ ] Notificações
- [ ] Busca de usuários e posts
- [ ] Sistema de conexões
- [ ] Feed de vagas de emprego

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona perfeitamente em:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

## 🎨 Paleta de Cores

- LinkedIn Blue: #0A66C2
- Background: #F3F2EF
- Text Primary: #000000
- Text Secondary: #666666
- Border: #E5E5E5

## 📄 Licença

Este projeto é apenas para fins educacionais e demonstrativos.
