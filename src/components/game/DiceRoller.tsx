 import React, { useState, useEffect } from 'react';
 import { cn } from '@/lib/utils';
 import { Dices } from 'lucide-react';
 
 interface DiceRollerProps {
   isRolling: boolean;
   result: number | null;
   onRollComplete?: (result: number) => void;
   onClose?: () => void;
 }
 
 export function DiceRoller({ isRolling, result, onRollComplete, onClose }: DiceRollerProps) {
   const [displayNumber, setDisplayNumber] = useState<number>(20);
   const [showResult, setShowResult] = useState(false);
 
   useEffect(() => {
     if (!isRolling) {
       if (result !== null) {
         setShowResult(true);
       }
       return;
     }
 
     setShowResult(false);
     const finalResult = Math.floor(Math.random() * 20) + 1;
     let iterations = 0;
     const maxIterations = 20;
 
     const interval = setInterval(() => {
       if (iterations < maxIterations) {
         setDisplayNumber(Math.floor(Math.random() * 20) + 1);
         iterations++;
       } else {
         setDisplayNumber(finalResult);
         setShowResult(true);
         clearInterval(interval);
         onRollComplete?.(finalResult);
       }
     }, 100);
 
     return () => clearInterval(interval);
   }, [isRolling, onRollComplete, result]);
 
   if (!isRolling && result === null) return null;
 
   return (
     <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
       <div 
         className={cn(
           'relative flex flex-col items-center justify-center',
           'p-8 md:p-12 rounded-3xl',
           'bg-gradient-to-br from-card to-muted',
           'pixel-border magic-glow'
         )}
         onClick={showResult ? onClose : undefined}
       >
         {/* D20 Dice */}
         <div
           className={cn(
             'relative w-32 h-32 md:w-40 md:h-40',
             'flex items-center justify-center',
             isRolling && 'animate-dice-shake'
           )}
         >
           {/* Dice background shape (hexagon-ish) */}
           <div 
             className={cn(
               'absolute inset-0',
               'bg-gradient-to-br from-magic-purple to-magic-blue',
               'clip-path-hexagon',
               'golden-glow',
               showResult && result !== null && result >= 18 && 'from-magic-golden to-magic-golden-glow'
             )}
             style={{
               clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
             }}
           />
           
           {/* Number display */}
           <span 
             className={cn(
               'relative z-10 font-fredoka font-bold text-game-3xl',
               'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]',
               showResult && 'scale-110 transition-transform duration-300'
             )}
           >
             {displayNumber}
           </span>
         </div>
 
         {/* Result message */}
         {showResult && result !== null && (
           <div className="mt-6 text-center animate-fade-in">
             <p className="font-fredoka text-game-xl text-magic-golden font-bold">
               {result >= 18 ? '✨ Crítico! ✨' : result <= 3 ? '💫 Ops! 💫' : '🎲 Rolado!'}
             </p>
             <p className="mt-2 text-muted-foreground text-game-sm">
               Toque para continuar
             </p>
           </div>
         )}
 
         {/* Rolling indicator */}
         {isRolling && (
           <p className="mt-6 font-fredoka text-game-lg text-foreground animate-pulse">
             Rolando o dado...
           </p>
         )}
       </div>
     </div>
   );
 }