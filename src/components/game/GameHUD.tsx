 import React from 'react';
 import { cn } from '@/lib/utils';
 import { HeartBar } from './HeartBar';
 import { CoinCounter } from './CoinCounter';
 import { Sparkles, Volume2, VolumeX } from 'lucide-react';
 
 interface GameHUDProps {
   playerName: string;
   hearts: number;
   maxHearts: number;
   coins: number;
   musicEnabled: boolean;
   onToggleMusic: () => void;
   className?: string;
 }
 
 export function GameHUD({
   playerName,
   hearts,
   maxHearts,
   coins,
   musicEnabled,
   onToggleMusic,
   className,
 }: GameHUDProps) {
   return (
     <div className={cn(
       'w-full p-4 md:p-6',
       'bg-gradient-to-b from-card/90 to-transparent',
       'backdrop-blur-sm',
       className
     )}>
       <div className="flex items-center justify-between gap-4 flex-wrap">
         {/* Player name with decorations */}
         <div className="flex items-center gap-2">
           <Sparkles className="w-5 h-5 text-magic-golden animate-sparkle" />
           <h2 className="font-fredoka font-bold text-game-lg md:text-game-xl text-foreground">
             {playerName}
           </h2>
           <Sparkles className="w-5 h-5 text-magic-golden animate-sparkle" style={{ animationDelay: '0.5s' }} />
         </div>
 
         {/* Stats section */}
         <div className="flex items-center gap-4 md:gap-6">
           <HeartBar current={hearts} max={maxHearts} />
           <CoinCounter amount={coins} />
           
           {/* Audio toggle */}
           <button
             onClick={onToggleMusic}
             className={cn(
               'p-2 rounded-lg transition-colors',
               'hover:bg-muted',
               musicEnabled ? 'text-magic-golden' : 'text-muted-foreground'
             )}
             aria-label={musicEnabled ? 'Desligar som' : 'Ligar som'}
           >
             {musicEnabled ? (
               <Volume2 className="w-6 h-6" />
             ) : (
               <VolumeX className="w-6 h-6" />
             )}
           </button>
         </div>
       </div>
     </div>
   );
 }