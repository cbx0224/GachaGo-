import React from 'react';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Share2, MapPin } from 'lucide-react';
import { GachaResult } from '../types';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface CommunityProps {
  feed: GachaResult[];
}

export const Community: React.FC<CommunityProps> = ({ feed }) => {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-accent uppercase">冒險者社群</h1>
        <p className="text-gray-600">看看其他冒險者轉到了什麼驚喜！</p>
      </div>

      <div className="columns-1 md:columns-2 gap-6 space-y-6">
        {feed.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="break-inside-avoid"
          >
            <Card className="brutal-border overflow-hidden">
              <div className="relative">
                <img 
                  src={post.photoUrl || post.imageUrl} 
                  className="w-full h-auto object-cover" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-brand-orange text-white border-none">
                    {post.destination}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-brand-black overflow-hidden">
                    <img src={post.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.userId}`} alt="avatar" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{post.userName || '神秘冒險者'}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin size={10} /> {post.destination}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-700">
                  {post.isCompleted ? `我真的去了！${post.destination} 的 ${post.food} 超讚！` : `剛轉到 ${post.destination}，準備出發！`}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-4">
                    <button className="flex items-center gap-1 text-gray-500 hover:text-brand-orange transition-colors">
                      <Heart size={18} /> <span className="text-xs font-bold">24</span>
                    </button>
                    <button className="flex items-center gap-1 text-gray-500 hover:text-brand-neon transition-colors">
                      <MessageCircle size={18} /> <span className="text-xs font-bold">3</span>
                    </button>
                  </div>
                  <button className="text-gray-500 hover:text-brand-black transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
