import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Calendar, MapPin, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { GachaResult } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface AdventuresProps {
  adventures: GachaResult[];
  onUpload: (id: string) => void;
}

export const Adventures: React.FC<AdventuresProps> = ({ adventures, onUpload }) => {
  const completed = adventures.filter(a => a.isCompleted);
  const pending = adventures.filter(a => !a.isCompleted);

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-accent uppercase">我的冒險清單</h1>
        <div className="flex items-center gap-2">
          <Trophy className="text-brand-orange" />
          <span className="font-bold">{completed.length} 個成就</span>
        </div>
      </div>

      <div className="grid gap-8">
        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Calendar className="text-brand-orange" /> 進行中的任務
          </h2>
          {pending.length === 0 ? (
            <p className="text-gray-500 italic">目前沒有進行中的任務，快去轉一個吧！</p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {pending.map(adventure => (
                <Card key={adventure.id} className="brutal-border overflow-hidden">
                  <div className="h-32 relative">
                    <img src={adventure.imageUrl} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                      <h3 className="text-white font-bold">{adventure.destination}</h3>
                    </div>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <div className="text-sm text-gray-600">
                      <p>🍴 {adventure.food}</p>
                      <p>📸 {adventure.activity}</p>
                    </div>
                    <button 
                      onClick={() => onUpload(adventure.id)}
                      className="w-full py-2 bg-brand-neon text-brand-black font-bold rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                    >
                      <ImageIcon size={16} /> 上傳照片解鎖
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <CheckCircle2 className="text-brand-neon" /> 已解鎖成就
          </h2>
          <ScrollArea className="h-[400px] rounded-xl brutal-border bg-white p-4">
            <div className="space-y-4">
              {completed.map(adventure => (
                <div key={adventure.id} className="flex gap-4 p-4 border-b last:border-0 items-center">
                  <div className="w-16 h-16 rounded-full bg-brand-orange/20 flex items-center justify-center shrink-0 border-2 border-brand-orange">
                    <Trophy className="text-brand-orange" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold">{adventure.destination} 征服者</h3>
                    <p className="text-xs text-gray-500">解鎖於 {new Date(adventure.unlockedAt).toLocaleDateString()}</p>
                  </div>
                  <Badge className="bg-brand-neon text-brand-black">已完成</Badge>
                </div>
              ))}
              {completed.length === 0 && (
                <p className="text-center text-gray-400 py-8">尚未解鎖任何成就</p>
              )}
            </div>
          </ScrollArea>
        </section>
      </div>
    </div>
  );
};
