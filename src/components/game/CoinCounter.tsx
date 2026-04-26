 import React from 'react';
 import { cn } from '@/lib/utils';
 import { Coins } from 'lucide-react';
 
 interface CoinCounterProps {
   amount: number;
   className?: string;
   animate?: boolean;
 }
 
 export function CoinCounter({ amount, className, animate = false }: CoinCounterProps) {
   return (
     <div className={cn(
       'flex items-center gap-2 px-4 py-2 rounded-xl',
       'bg-gradient-to-r from-magic-golden/20 to-magic-golden-glow/20',
       'border-2 border-magic-golden/50',
       className
     )}>
       <Coins 
         className={cn(
           'w-6 h-6 md:w-8 md:h-8 text-magic-golden',
           'drop-shadow-[0_0_8px_hsl(45,90%,55%)]',
           animate && 'animate-coin-spin'
         )} 
       />
       <span className="font-fredoka font-bold text-game-lg text-magic-golden tabular-nums">
         {amount}
       </span>
     </div>
   );
 }