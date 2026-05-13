/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { GachaMachine } from './components/GachaMachine';
import { GachaResult } from './components/GachaResult';
import { Adventures } from './components/Adventures';
import { Community } from './components/Community';
import { Navbar } from './components/Navbar';
import { Page, GachaResult as GachaResultType } from './types';
import { generateTravelGacha } from './lib/gemini';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('gacha');
  const [isSpinning, setIsSpinning] = useState(false);
  const [currentResult, setCurrentResult] = useState<GachaResultType | null>(null);
  const [myAdventures, setMyAdventures] = useState<GachaResultType[]>(() => {
    const saved = localStorage.getItem('travel_gacha_adventures');
    return saved ? JSON.parse(saved) : [];
  });
  const [communityFeed, setCommunityFeed] = useState<GachaResultType[]>([]);

  // Persist adventures to localStorage
  useEffect(() => {
    localStorage.setItem('travel_gacha_adventures', JSON.stringify(myAdventures));
  }, [myAdventures]);

  // Mock initial community feed
  useEffect(() => {
    const mockFeed: GachaResultType[] = [
      {
        id: '1',
        destination: '台南安平',
        food: '牛肉湯',
        activity: '在夕陽下騎單車',
        budget: 3000,
        imageUrl: 'https://picsum.photos/seed/tainan/800/600',
        description: '台南的慢活節奏，最適合想逃離城市喧囂的你。',
        unlockedAt: Date.now() - 86400000,
        isCompleted: true,
        photoUrl: 'https://picsum.photos/seed/tainan-trip/800/600',
        userId: 'user1',
        userName: '小明',
      },
      {
        id: '2',
        destination: '花蓮太魯閣',
        food: '原住民風味餐',
        activity: '徒步白楊步道',
        budget: 5000,
        imageUrl: 'https://picsum.photos/seed/hualien/800/600',
        description: '大自然的鬼斧神工，絕對能震撼你的心靈。',
        unlockedAt: Date.now() - 172800000,
        isCompleted: false,
        userId: 'user2',
        userName: '阿強',
      }
    ];
    setCommunityFeed(mockFeed);
  }, []);

  const handleSpin = async (budget: number) => {
    setIsSpinning(true);
    try {
      const result = await generateTravelGacha(budget);
      setCurrentResult(result);
      setCurrentPage('result');
      toast.success('轉蛋成功！看看你抽到了什麼？');
    } catch (error) {
      console.error(error);
      toast.error('轉蛋失敗，請再試一次');
    } finally {
      setIsSpinning(false);
    }
  };

  const handleComplete = () => {
    if (currentResult) {
      setMyAdventures([currentResult, ...myAdventures]);
      setCurrentPage('adventures');
      toast.success('已加入冒險清單！');
    }
  };

  const handleUpload = (id: string) => {
    setMyAdventures(prev => prev.map(a => 
      a.id === id ? { ...a, isCompleted: true, photoUrl: 'https://picsum.photos/seed/completed/800/600' } : a
    ));
    toast.success('恭喜解鎖成就勳章！');
  };

  return (
    <div className="min-h-screen pb-32">
      <header className="p-6 flex justify-center">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-accent text-brand-orange uppercase tracking-tighter">
            Travel Gacha
          </h1>
          <p className="text-sm font-bold tracking-widest uppercase text-gray-500">
            盲盒式旅遊隨機產生器
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4">
        {currentPage === 'gacha' && (
          <GachaMachine onSpin={handleSpin} isSpinning={isSpinning} />
        )}

        {currentPage === 'result' && currentResult && (
          <GachaResult 
            result={currentResult} 
            onBack={() => setCurrentPage('gacha')} 
            onComplete={handleComplete}
          />
        )}

        {currentPage === 'adventures' && (
          <Adventures adventures={myAdventures} onUpload={handleUpload} />
        )}

        {currentPage === 'community' && (
          <Community feed={[...myAdventures.filter(a => a.isCompleted), ...communityFeed]} />
        )}
      </main>

      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />
      <Toaster position="top-center" />
    </div>
  );
}

