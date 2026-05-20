import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Compass, 
  MapPin, 
  Award, 
  Camera, 
  Flag, 
  Globe, 
  DollarSign, 
  Crown, 
  Check, 
  Image as ImageIcon 
} from 'lucide-react';
import { GachaResult } from '../types';

interface AdventuresProps {
  adventures: GachaResult[];
  onUpload: (id: string) => void;
}

export const Adventures: React.FC<AdventuresProps> = ({ adventures, onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentUploadId, setCurrentUploadId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'ongoing' | 'achievements'>('ongoing');

  const completed = adventures.filter(a => a.isCompleted);
  const ongoing = adventures.filter(a => !a.isCompleted);

  // Statistics
  const totalBudget = completed.reduce((sum, curr) => sum + (curr.budget || 0), 0);
  const currentLevel = 1 + Math.floor(completed.length / 2);
  const expInCurrentLevel = completed.length % 2;
  const expPercent = expInCurrentLevel * 50;

  // Badge Status
  const hasFirstStepBadge = completed.length >= 1;
  const hasBudgetBadge = completed.some(a => a.budget && a.budget >= 100000);
  
  const countAsia = completed.filter(a => {
    const d = a.destination || '';
    return d.includes('日本') || d.includes('台灣') || d.includes('泰國') || d.includes('菲律賓') || d.includes('緬甸') || d.includes('中國') || d.includes('馬來西亞') || d.includes('新加坡') || d.includes('印尼') || d.includes('越南') || d.includes('蒙古') || d.includes('尼泊爾') || d.includes('北韓') || d.includes('台南') || d.includes('安平');
  }).length;
  const hasAsiaBadge = countAsia >= 1;

  const countCold = completed.filter(a => {
    const d = a.destination || '';
    return d.includes('冰島') || d.includes('羅瓦涅米') || d.includes('卑爾根') || d.includes('莫斯科') || d.includes('挪威') || d.includes('芬蘭') || d.includes('瑞典') || d.includes('太魯閣');
  }).length;
  const hasColdBadge = countCold >= 1;
  const hasMasterBadge = completed.length >= 5;

  const badges = [
    {
      id: 'first_step',
      title: '冒險初啟',
      desc: '成功解鎖 1 次冒險任務',
      unlocked: hasFirstStepBadge,
      icon: <Flag className="w-5 h-5" />,
    },
    {
      id: 'asia',
      title: '亞洲行腳',
      desc: '踏足富有文化魅力的亞洲地區',
      unlocked: hasAsiaBadge,
      icon: <Compass className="w-5 h-5" />,
    },
    {
      id: 'cold_explorer',
      title: '極寒征服者',
      desc: '勇闖極寒高緯地區',
      unlocked: hasColdBadge,
      icon: <Globe className="w-5 h-5" />,
    },
    {
      id: 'high_roller',
      title: '黃金投資家',
      desc: '完成一趟預算額度 10 萬以上的探險',
      unlocked: hasBudgetBadge,
      icon: <DollarSign className="w-5 h-5" />,
    },
    {
      id: 'adventure_master',
      title: '冒險大師',
      desc: '累積解鎖 5 次以上冒險',
      unlocked: hasMasterBadge,
      icon: <Crown className="w-5 h-5" />,
    }
  ];

  const triggerUpload = (id: string) => {
    setCurrentUploadId(id);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentUploadId) return;

    // Simulate upload and complete adventure
    onUpload(currentUploadId);
    setCurrentUploadId(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10">
      {/* Hidden file input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        className="hidden" 
        accept="image/*"
      />

      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-accent uppercase">我的冒險清單</h1>
          <p className="text-gray-500 font-bold">追蹤任務與探索成就勳章</p>
        </div>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">冒險家階級</p>
            <h2 className="text-2xl font-accent uppercase mt-1">
              Lv.{currentLevel} {currentLevel >= 4 ? '傳奇旅人' : currentLevel >= 2 ? '菁英探險家' : '新晉冒險家'}
            </h2>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] font-bold mb-1 text-gray-600">
              <span>EXP 進度</span>
              <span>{expInCurrentLevel}/2 任務數</span>
            </div>
            <div className="w-full bg-gray-100 h-2.5 rounded-full border border-black overflow-hidden">
              <div 
                className="bg-[#FFDC35] h-full transition-all duration-300" 
                style={{ width: `${expPercent}%` }} 
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">進行中任務</p>
            <h2 className="text-4xl font-accent mt-2">{ongoing.length} <span className="text-xs font-bold text-gray-400">個</span></h2>
          </div>
          <div className="w-12 h-12 rounded-full bg-gray-50 border-2 border-black flex items-center justify-center shrink-0">
            <Compass className="w-6 h-6 text-[#F6C1A1]" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">解鎖成就</p>
            <h2 className="text-4xl font-accent mt-2 text-[#FFDC35]">{completed.length} <span className="text-xs font-bold text-gray-400">個</span></h2>
          </div>
          <div className="w-12 h-12 rounded-full bg-yellow-50 border-2 border-black flex items-center justify-center shrink-0">
            <Trophy className="w-6 h-6 text-[#FFDC35]" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">累積探險經費</p>
            <h2 className="text-lg font-bold mt-2 font-mono">TWD ${totalBudget.toLocaleString()}</h2>
          </div>
          <div className="w-12 h-12 rounded-full bg-purple-50 border-2 border-black flex items-center justify-center shrink-0">
            <Award className="w-6 h-6 text-[#BD9EE1]" />
          </div>
        </div>
      </div>

      {/* Tab bar switch */}
      <div className="flex gap-4 border-b-2 border-black pb-2">
        <button
          onClick={() => setActiveTab('ongoing')}
          className={`px-5 py-2.5 font-bold rounded-xl transition-all duration-150 flex items-center gap-2 border-2 text-sm ${
            activeTab === 'ongoing' 
              ? 'bg-[#F6C1A1] border-black text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -translate-x-0.5 -translate-y-0.5' 
              : 'bg-transparent border-transparent text-gray-500'
          }`}
        >
          <Compass className="w-4 h-4" /> 進行中任務 ({ongoing.length})
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`px-5 py-2.5 font-bold rounded-xl transition-all duration-150 flex items-center gap-2 border-2 text-sm ${
            activeTab === 'achievements' 
              ? 'bg-[#FFDC35] border-black text-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] -translate-x-0.5 -translate-y-0.5' 
              : 'bg-transparent border-transparent text-gray-500'
          }`}
        >
          <Trophy className="w-4 h-4" /> 已征服成就牆 ({completed.length})
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'ongoing' && (
        <div className="grid sm:grid-cols-2 gap-6">
          {ongoing.map((adv) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={adv.id} 
              className="bg-white rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden"
            >
              <div className="h-48 relative">
                <img src={adv.imageUrl} className="w-full h-full object-cover" alt={adv.destination} referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-black/40 flex items-end p-4">
                  <h3 className="text-white font-bold text-xl">{adv.destination}</h3>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <div className="text-sm text-gray-600 font-bold space-y-1">
                  <p>🍴 美食：{adv.food}</p>
                  <p>📸 任務：{adv.activity}</p>
                  {adv.budget && <p className="font-mono text-xs">探險預算：TWD ${adv.budget.toLocaleString()}</p>}
                </div>
                <button 
                  onClick={() => triggerUpload(adv.id)}
                  className="w-full py-3 font-bold rounded-xl bg-[#FFDC35] text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center justify-center gap-2"
                >
                  <Camera className="w-5 h-5" />
                  上傳照片確認任務
                </button>
              </div>
            </motion.div>
          ))}
          {ongoing.length === 0 && (
            <div className="col-span-full py-20 text-center bg-gray-50 rounded-3xl border-4 border-dashed border-gray-200">
              <Compass className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-400 font-bold text-xl">目前沒有進行中的探險任務！</p>
              <p className="text-sm text-gray-400 mt-2">快到扭蛋頁面轉出你的下一個神秘目的地吧！</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="space-y-10">
          {/* Badge Grid */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Award className="text-[#FFDC35]" /> 解鎖專屬「成就勳章」
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              {badges.map(b => (
                <div 
                  key={b.id} 
                  className={`relative p-4 rounded-2xl border-2 flex flex-col items-center justify-center text-center transition-all ${
                    b.unlocked 
                      ? 'bg-yellow-50 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]' 
                      : 'bg-gray-100/50 border-gray-200 opacity-40'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-full border border-black flex items-center justify-center mb-2 ${b.unlocked ? 'bg-[#FFDC35] text-black' : 'bg-gray-200 text-gray-400'}`}>
                    {b.icon}
                  </div>
                  <h4 className="font-bold text-xs">{b.title}</h4>
                  <p className="text-[9px] text-gray-500 mt-1 leading-tight">{b.desc}</p>
                  
                  {b.unlocked && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-0.5 border border-black shadow-sm">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Polaroid Collection */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <ImageIcon className="text-[#BD9EE1]" /> 征服目的地・拍立得足跡
              </h3>
              <span className="text-xs font-bold text-gray-500">已解鎖 {completed.length} 個足跡</span>
            </div>
            
            {completed.length === 0 ? (
              <div className="py-20 text-center bg-gray-50 rounded-3xl border-4 border-dashed border-gray-200">
                <Trophy className="w-16 h-16 mx-auto mb-4 text-gray-300 opacity-20" />
                <p className="text-gray-400 font-bold text-xl">目前成就牆是一片空白...</p>
                <p className="text-sm text-gray-400 mt-2">
                  實際前往該地區旅遊，並在上傳照片驗證任務後，即可在此解鎖榮譽一生的拍立得星章！
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {completed.map((adv, index) => (
                  <div 
                    key={adv.id} 
                    className="bg-[#FAF9F5] p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-sm hover:rotate-0 transition-transform hover:scale-[1.03] relative duration-150 flex flex-col justify-between"
                    style={{ transform: `rotate(${(index % 2 === 0 ? 1 : -1) * 1.5}deg)` }}
                  >
                    {/* Tape decor */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-200/80 border border-black/20 w-16 h-5 rotate-[1deg] z-10 flex items-center justify-center font-bold text-[9px] uppercase tracking-wider shadow-sm text-yellow-800">
                      📍 PINNED
                    </div>

                    {/* Image frame */}
                    <div className="relative aspect-square overflow-hidden border-2 border-black bg-white">
                      <img 
                        src={adv.photoUrl || adv.imageUrl} 
                        className="w-full h-full object-cover" 
                        alt={adv.destination}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-2 right-2 bg-red-600/90 text-white border border-black font-accent text-[9px] px-2 py-0.5 rounded tracking-wider scale-90 -rotate-12">
                        ✓ CONQUERED
                      </div>
                    </div>

                    {/* Caption */}
                    <div className="mt-4 space-y-2 text-center flex-1 flex flex-col justify-end">
                      <h4 className="font-accent text-lg font-bold border-b border-dashed border-black/20 pb-1 text-black">
                        {adv.destination}
                      </h4>
                      <div className="text-[10px] text-gray-600 space-y-1 font-bold">
                        <p>🎯 解鎖：{adv.activity}</p>
                        {adv.budget && (
                          <span className="text-[8px] text-[#F6C1A1] bg-black px-1.5 py-0.5 rounded inline-block mt-1">
                            TWD ${adv.budget.toLocaleString()} 探險
                          </span>
                        )}
                        <p className="text-[8px] italic mt-1 text-gray-400">
                          解鎖日期 {adv.unlockedAt ? new Date(adv.unlockedAt).toLocaleDateString() : 'N/A'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
