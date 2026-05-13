import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Utensils, Camera, Share2, CheckCircle2 } from 'lucide-react';
import { GachaResult as GachaResultType } from '../types';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface GachaResultProps {
  result: GachaResultType;
  onBack: () => void;
  onComplete: () => void;
}

export const GachaResult: React.FC<GachaResultProps> = ({ result, onBack, onComplete }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto p-4 space-y-6"
    >
      <div className="relative aspect-video rounded-3xl overflow-hidden brutal-border">
        <img
          src={result.imageUrl}
          alt={result.destination}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
          <Badge className="w-fit mb-2 bg-brand-neon text-brand-black hover:bg-brand-neon">
            預算: ${result.budget}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-accent text-white uppercase leading-none">
            {result.destination}
          </h1>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="brutal-border">
          <CardHeader>
            <CardTitle className="flex items-center text-brand-orange">
              <Utensils className="mr-2" /> 必吃食物
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold">{result.food}</p>
          </CardContent>
        </Card>

        <Card className="brutal-border">
          <CardHeader>
            <CardTitle className="flex items-center text-brand-neon">
              <Camera className="mr-2" /> 必做一件事
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xl font-bold">{result.activity}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="brutal-border bg-white">
        <CardContent className="pt-6">
          <p className="text-gray-600 leading-relaxed italic">
            "{result.description}"
          </p>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button 
          onClick={() => window.open(`https://www.google.com/maps/search/${result.destination}`, '_blank')}
          variant="outline" 
          className="flex-1 h-14 brutal-border"
        >
          <MapPin className="mr-2" /> 查看地圖
        </Button>
        <Button 
          onClick={() => window.open(`https://www.google.com/travel/flights?q=flights+to+${result.destination}`, '_blank')}
          variant="outline" 
          className="flex-1 h-14 brutal-border"
        >
          <Share2 className="mr-2" /> 找機票/車票
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button onClick={onBack} variant="outline" className="flex-1 h-14 brutal-border">
          再轉一次
        </Button>
        <Button onClick={onComplete} className="flex-1 h-14 brutal-button">
          <CheckCircle2 className="mr-2" /> 我要去冒險！
        </Button>
      </div>
      
      <div className="bg-brand-neon/10 p-4 rounded-xl border border-brand-neon/20 flex items-start gap-3">
        <MapPin className="text-brand-neon shrink-0 mt-1" />
        <p className="text-sm text-gray-700">
          <strong>小撇步：</strong> 點擊「我要去冒險」將此任務加入你的冒險清單。完成後上傳照片即可解鎖專屬勳章！
        </p>
      </div>
    </motion.div>
  );
};
