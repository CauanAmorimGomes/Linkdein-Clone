import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProfileCard from './components/ProfileCard';
import CreatePost from './components/CreatePost';
import PostCard from './components/PostCard';
import CreatePostModal from './components/CreatePostModal';
import UserProfile from './components/UserProfile';
import Sidebar from './components/Sidebar';
import EmptyState from './components/EmptyState';
import { Post, Comment } from './types';
import { mockPosts, currentUser } from './data/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // Ordenar posts por timestamp (mais recentes primeiro)
  useEffect(() => {
    setPosts([...posts].sort((a, b) => b.timestamp - a.timestamp));
  }, []);

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isLiked = post.likes.includes(currentUser.id);
        return {
          ...post,
          likes: isLiked
            ? post.likes.filter(id => id !== currentUser.id)
            : [...post.likes, currentUser.id]
        };
      }
      return post;
    }));
  };

  const handleComment = (postId: string, content: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment: Comment = {
          id: `c${Date.now()}`,
          userId: currentUser.id,
          userName: currentUser.name,
          userPhoto: currentUser.photoURL,
          content,
          timestamp: Date.now()
        };
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));
  };

  const handleCreatePost = (content: string, imageURL?: string) => {
    const newPost: Post = {
      id: `p${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userPhoto: currentUser.photoURL,
      userHeadline: currentUser.headline,
      content,
      imageURL,
      timestamp: Date.now(),
      likes: [],
      comments: []
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header 
        currentUser={currentUser} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-3">
            <div className="sticky top-20">
              <ProfileCard 
                user={currentUser}
                onViewProfile={() => setShowProfile(true)}
              />
            </div>
          </div>

          {/* Main Feed */}
          <div className="lg:col-span-6">
            <div className="space-y-4">
              <CreatePost 
                currentUser={currentUser}
                onOpenModal={() => setShowCreateModal(true)}
              />

              {posts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUserId={currentUser.id}
                  currentUserPhoto={currentUser.photoURL}
                  currentUserName={currentUser.name}
                  onLike={handleLike}
                  onComment={handleComment}
                />
              ))}

              {posts.length === 0 && (
                <EmptyState onCreatePost={() => setShowCreateModal(true)} />
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-3">
            <div className="sticky top-20">
              <Sidebar />
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showCreateModal && (
        <CreatePostModal
          currentUser={currentUser}
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreatePost}
        />
      )}

      {showProfile && (
        <UserProfile
          user={currentUser}
          isOwnProfile={true}
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
}

export default App;
