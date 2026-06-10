import { useState } from 'react';
import { ThumbsUp, MessageSquare, Repeat2, Send, MoreHorizontal, Globe } from 'lucide-react';
import { Post, Comment } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale/pt-BR';

interface PostCardProps {
  post: Post;
  currentUserId: string;
  currentUserPhoto: string;
  currentUserName: string;
  onLike: (postId: string) => void;
  onComment: (postId: string, content: string) => void;
}

export default function PostCard({
  post,
  currentUserId,
  currentUserPhoto,
  currentUserName,
  onLike,
  onComment,
}: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  
  const isLiked = post.likes.includes(currentUserId);
  const likesCount = post.likes.length;
  const commentsCount = post.comments.length;

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      onComment(post.id, commentText);
      setCommentText('');
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      {/* Post Header */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-start gap-3">
            <img
              src={post.userPhoto}
              alt={post.userName}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <h3 className="font-semibold text-sm text-gray-900">{post.userName}</h3>
              <p className="text-xs text-gray-600 line-clamp-1">{post.userHeadline}</p>
              <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                <span>
                  {formatDistanceToNow(post.timestamp, { addSuffix: true, locale: ptBR })}
                </span>
                <span>•</span>
                <Globe className="w-3 h-3" />
              </div>
            </div>
          </div>
          <button className="text-gray-500 hover:bg-gray-100 p-2 rounded-full">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Post Content */}
        <div className="text-sm text-gray-900 whitespace-pre-line mb-3">
          {post.content}
        </div>

        {/* Post Image */}
        {post.imageURL && (
          <img
            src={post.imageURL}
            alt="Post"
            className="w-full rounded -mx-4 px-4 mb-3"
          />
        )}

        {/* Engagement Stats */}
        {(likesCount > 0 || commentsCount > 0) && (
          <div className="flex items-center justify-between text-xs text-gray-600 pb-3 border-b border-gray-200">
            <div className="flex items-center gap-1">
              {likesCount > 0 && (
                <button 
                  onClick={() => setShowComments(!showComments)}
                  className="flex items-center gap-1 hover:text-[#0A66C2]"
                >
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-[#0A66C2] rounded-full flex items-center justify-center">
                      <ThumbsUp className="w-2.5 h-2.5 text-white fill-white" />
                    </div>
                  </div>
                  <span>{likesCount}</span>
                </button>
              )}
            </div>
            {commentsCount > 0 && (
              <button 
                onClick={() => setShowComments(!showComments)}
                className="hover:text-[#0A66C2]"
              >
                {commentsCount} {commentsCount === 1 ? 'comentário' : 'comentários'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-around border-t border-gray-200 py-1">
        <button
          onClick={() => onLike(post.id)}
          className={`flex items-center gap-2 px-4 py-2.5 hover:bg-gray-50 rounded transition-colors flex-1 justify-center ${
            isLiked ? 'text-[#0A66C2]' : 'text-gray-600'
          }`}
        >
          <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          <span className="text-sm font-medium">Recomendar</span>
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-2 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded transition-colors flex-1 justify-center"
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-sm font-medium">Comentar</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded transition-colors flex-1 justify-center">
          <Repeat2 className="w-5 h-5" />
          <span className="text-sm font-medium">Compartilhar</span>
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 text-gray-600 hover:bg-gray-50 rounded transition-colors flex-1 justify-center">
          <Send className="w-5 h-5" />
          <span className="text-sm font-medium">Enviar</span>
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="border-t border-gray-200 px-4 py-3">
          {/* Add Comment */}
          <form onSubmit={handleSubmitComment} className="flex items-start gap-2 mb-4">
            <img
              src={currentUserPhoto}
              alt={currentUserName}
              className="w-8 h-8 rounded-full flex-shrink-0"
            />
            <div className="flex-1 relative">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Adicione um comentário..."
                className="w-full px-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:border-transparent"
              />
              {commentText.trim() && (
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#0A66C2] font-semibold text-sm hover:text-[#004182]"
                >
                  Publicar
                </button>
              )}
            </div>
          </form>

          {/* Comments List */}
          <div className="space-y-3">
            {post.comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CommentItem({ comment }: { comment: Comment }) {
  return (
    <div className="flex items-start gap-2">
      <img
        src={comment.userPhoto}
        alt={comment.userName}
        className="w-8 h-8 rounded-full flex-shrink-0"
      />
      <div className="flex-1">
        <div className="bg-gray-100 rounded-lg px-3 py-2">
          <h4 className="font-semibold text-sm text-gray-900">{comment.userName}</h4>
          <p className="text-sm text-gray-700 mt-0.5">{comment.content}</p>
        </div>
        <div className="flex items-center gap-3 mt-1 px-3">
          <span className="text-xs text-gray-500">
            {formatDistanceToNow(comment.timestamp, { addSuffix: true, locale: ptBR })}
          </span>
          <button className="text-xs text-gray-600 font-semibold hover:text-[#0A66C2]">
            Recomendar
          </button>
          <button className="text-xs text-gray-600 font-semibold hover:text-[#0A66C2]">
            Responder
          </button>
        </div>
      </div>
    </div>
  );
}
