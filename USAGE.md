# Guia de Uso - LinkedIn Clone

## 🎮 Como Usar a Aplicação

### Navegação Principal

#### 1. Header (Barra Superior)
- **Logo "in"**: Representa o LinkedIn
- **Barra de Pesquisa**: Interface para buscar (funcionalidade visual)
- **Abas de Navegação**:
  - 🏠 **Início**: Feed principal (ativa por padrão)
  - 👥 **Minha rede**: Gerenciar conexões
  - 💼 **Vagas**: Buscar oportunidades
  - 💬 **Mensagens**: Chat com conexões
  - 🔔 **Notificações**: Atualizações
  - 👤 **Eu**: Menu do usuário

### Feed de Posts

#### Visualizar Posts
- Posts aparecem em ordem cronológica reversa (mais recentes primeiro)
- Cada post mostra:
  - Foto e nome do autor
  - Headline profissional
  - Tempo desde a publicação
  - Conteúdo do post
  - Imagem (se houver)
  - Estatísticas de curtidas e comentários

#### Interagir com Posts

**Curtir/Recomendar**
1. Clique no botão 👍 "Recomendar"
2. O ícone fica azul quando curtido
3. O contador de curtidas aumenta
4. Clique novamente para remover a curtida

**Comentar**
1. Clique no botão 💬 "Comentar"
2. A seção de comentários se expande
3. Digite seu comentário no campo de texto
4. Pressione Enter ou clique em "Publicar"
5. Seu comentário aparece imediatamente

**Outras Ações**
- 🔄 **Compartilhar**: Repostar conteúdo (visual)
- ✉️ **Enviar**: Enviar por mensagem (visual)
- ⋯ **Menu**: Mais opções (visual)

### Criar Publicações

#### Criar um Novo Post
1. Localize o card "Começar uma publicação" no topo do feed
2. Clique no campo de texto ou em qualquer botão de ação
3. O modal de criação se abre

#### No Modal de Criação
1. **Digite o Conteúdo**: Escreva sua mensagem na área de texto
2. **Adicionar Imagem** (opcional):
   - Clique no ícone 🖼️ Foto
   - Cole a URL de uma imagem
   - Veja o preview em tempo real
3. **Publicar**: Clique no botão azul "Publicar"
4. **Cancelar**: Clique no ✕ no canto superior direito

#### Botões de Ação Rápida
- 🖼️ **Foto**: Adicionar imagens ao post
- 🎥 **Vídeo**: Upload de vídeos (visual)
- 📅 **Evento**: Criar eventos (visual)
- 📄 **Escrever artigo**: Artigos longos (visual)

### Perfil do Usuário

#### Visualizar Seu Perfil
1. Clique na sua foto no card da sidebar esquerda
2. OU clique no seu nome
3. O modal de perfil completo se abre

#### Informações do Perfil
- **Cabeçalho**: Foto de capa e foto de perfil
- **Nome e Headline**: Informações principais
- **Localização**: Cidade/país
- **Conexões**: Número de contatos
- **Sobre**: Descrição profissional
- **Experiência**: Histórico de trabalho
- **Formação**: Histórico acadêmico

#### Ações no Perfil
- **Editar perfil**: Modificar informações (visual)
- **Conectar**: Enviar solicitação (para outros perfis)
- **Mensagem**: Iniciar conversa (para outros perfis)

### Sidebar Esquerda

#### Card de Perfil
- Mostra sua foto e informações básicas
- Contador de conexões
- Link para expandir rede
- "Meus itens" com favoritos

### Sidebar Direita

#### LinkedIn Notícias
- Notícias em destaque do setor
- Contador de leitores
- Clique em qualquer notícia para expandir (visual)

#### Anúncios
- Conteúdo promocional
- Oportunidades de carreira

## 💡 Dicas de Uso

### Para Melhor Experiência

1. **Crie Posts Variados**
   - Use quebras de linha para melhor legibilidade
   - Adicione hashtags (#exemplo)
   - Inclua emojis para expressividade

2. **Interaja com Conteúdo**
   - Curta posts relevantes
   - Deixe comentários construtivos
   - Use a funcionalidade de comentários para discussões

3. **Gerencie Seu Feed**
   - Posts mais recentes aparecem primeiro
   - Seus novos posts aparecem imediatamente no topo

### Atalhos e Recursos

- **Escape**: Fecha modais abertos
- **Enter**: Publica comentários
- **Scroll**: Rolagem suave com scrollbar customizada
- **Hover**: Efeitos visuais em botões e links

## 🎨 Personalização

### Adicionar Imagens
Quando adicionar imagens via URL, use URLs de:
- Unsplash: `https://images.unsplash.com/...`
- Imgur: `https://i.imgur.com/...`
- Ou qualquer URL pública de imagem

### Formatar Texto
- **Quebras de linha**: Pressione Enter para nova linha
- **Parágrafos**: Deixe uma linha em branco
- **Listas**: Use marcadores (-, •, etc.)

## 📱 Versão Mobile

Em dispositivos móveis:
- A sidebar esquerda é empurrada para cima
- A sidebar direita pode ser ocultada
- O header se adapta para telas menores
- Botões ficam apenas com ícones

## 🔄 Atualizar Dados

### Dados Mockados
Atualmente, a aplicação usa dados de demonstração:
- 4 usuários mockados
- 5 posts pré-criados
- Comentários de exemplo

### Adicionar Novos Posts
Todos os novos posts que você criar ficam salvos na sessão atual.
Para persistência real, conecte ao Firebase.

## ⚙️ Configurações

### Para Desenvolvedores

#### Modificar Usuário Atual
Edite `src/data/mockData.ts`:
```typescript
export const currentUser = mockUsers[0]; // Altere o índice
```

#### Adicionar Mais Posts
Adicione ao array `mockPosts` em `src/data/mockData.ts`

#### Personalizar Cores
Modifique as cores em `src/App.tsx` e componentes:
- `#0A66C2`: Azul principal do LinkedIn
- `#004182`: Azul hover
- `#F3F2EF`: Background

## 🐛 Solução de Problemas

### Imagens Não Carregam
- Verifique se a URL é válida
- Certifique-se de que a URL termina em .jpg, .png, etc.
- Teste a URL em uma nova aba do navegador

### Posts Não Aparecem
- Atualize a página
- Verifique o console do navegador (F12)

### Modal Não Abre
- Clique diretamente no botão ou campo de texto
- Verifique se não há outros modais abertos

## 🎯 Casos de Uso

### Cenário 1: Networking Profissional
1. Visualize posts de profissionais da sua área
2. Curta e comente em conteúdo relevante
3. Compartilhe suas próprias experiências

### Cenário 2: Busca de Emprego
1. Navegue para a seção "Vagas"
2. Veja posts sobre oportunidades
3. Conecte-se com recrutadores

### Cenário 3: Compartilhar Conhecimento
1. Crie posts educativos
2. Adicione imagens ilustrativas
3. Inicie discussões nos comentários

## 📞 Suporte

Para dúvidas ou problemas:
- Consulte a documentação no README.md
- Verifique FEATURES.md para lista de funcionalidades
- Abra uma issue no repositório

---

**Aproveite sua experiência no LinkedIn Clone! 🚀**
