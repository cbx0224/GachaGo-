import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Dice5, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';

interface GachaMachineProps {
  onSpin: (budget: number) => void;
  isSpinning: boolean;
}

export const GachaMachine: React.FC<GachaMachineProps> = ({ onSpin, isSpinning }) => {
  const [budget, setBudget] = useState(5000);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-4">
      {/* Fox Gacha Machine */}
      <div className="relative w-full max-w-md aspect-[3/4] flex flex-col items-center">
        {/* Fox Ears */}
        <div className="absolute -top-6 left-12 w-16 h-20 bg-brand-orange rounded-t-full rotate-[-15deg] brutal-border z-0" />
        <div className="absolute -top-6 right-12 w-16 h-20 bg-brand-orange rounded-t-full rotate-[15deg] brutal-border z-0" />
        
        {/* Fox Head / Machine Body */}
        <div className="relative w-full h-full bg-brand-orange rounded-[60px] p-8 shadow-2xl overflow-hidden brutal-border z-10 flex flex-col">
          {/* Fox Face Details */}
          <div className="flex justify-between px-12 mb-4">
            <div className="w-6 h-6 bg-brand-black rounded-full" /> {/* Eye */}
            <div className="w-6 h-6 bg-brand-black rounded-full" /> {/* Eye */}
          </div>
          
          {/* Machine Glass (Fox Belly Area) */}
          <div className="flex-1 bg-white/30 rounded-3xl border-4 border-brand-black overflow-hidden relative mb-12">
            <AnimatePresence>
              {isSpinning ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center bg-brand-black/40 backdrop-blur-sm z-20"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <RefreshCw className="w-16 h-16 text-brand-neon" />
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Balls inside */}
            <div className="grid grid-cols-4 gap-4 p-4 opacity-70">
              {[...Array(12)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={isSpinning ? {
                    x: [0, Math.random() * 60 - 30, 0],
                    y: [0, Math.random() * 60 - 30, 0],
                    rotate: [0, 360],
                  } : {}}
                  transition={{ duration: 0.4, repeat: isSpinning ? Infinity : 0 }}
                  className={`w-10 h-10 rounded-full border-2 border-brand-black ${
                    i % 3 === 0 ? 'bg-brand-neon' : i % 3 === 1 ? 'bg-white' : 'bg-brand-black'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Machine Handle (Fox Nose Area) */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-24 h-24 bg-brand-black rounded-full flex items-center justify-center border-4 border-white shadow-xl">
            <motion.div 
              animate={isSpinning ? { rotate: 360 } : {}}
              transition={{ duration: 0.5, repeat: isSpinning ? Infinity : 0 }}
              className="w-16 h-4 bg-white rounded-full" 
            />
          </div>

          {/* Exit Hole */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-20 h-8 bg-brand-black rounded-t-xl" />
        </div>
      </div>

      {/* Controls */}
      <div className="w-full max-w-md space-y-6 bg-white p-8 rounded-2xl brutal-border">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-bold uppercase tracking-wider">預算設定 (TWD)</label>
            <span className="text-2xl font-accent text-brand-orange">${budget}</span>
          </div>
          <Slider
            value={[budget]}
            onValueChange={(v) => setBudget(v[0])}
            max={50000}
            step={500}
            className="py-4"
          />
        </div>

        <Button
          onClick={() => onSpin(budget)}
          disabled={isSpinning}
          className="w-full h-16 text-xl brutal-button"
        >
          {isSpinning ? '正在尋找冒險...' : (
            <>
              <Sparkles className="mr-2 h-6 w-6" />
              立即轉動轉蛋！
            </>
          )}
        </Button>
        
        <p className="text-center text-xs text-gray-500 font-medium">
          <Dice5 className="inline-block w-3 h-3 mr-1" />
          隨機產生目的地、必吃美食與必做清單
        </p>
      </div>
    </div>
  );
};
