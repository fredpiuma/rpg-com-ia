 import React from 'react';
 import { cn } from '@/lib/utils';
 import { Heart } from 'lucide-react';
 
 interface HeartBarProps {
   current: number;
   max: number;
   className?: string;
   animate?: boolean;
 }
 
 export function HeartBar({ current, max, className, animate = false }: HeartBarProps) {
   return (
     <div className={cn('flex items-center gap-1', className)}>
       {Array.from({ length: max }).map((_, index) => {
         const isFilled = index < current;
         return (
           <Heart
             key={index}
             className={cn(
               'w-6 h-6 md:w-8 md:h-8 transition-all duration-300',
               isFilled 
                 ? 'text-heart-full fill-heart-full drop-shadow-[0_0_8px_hsl(0,75%,55%)]' 
                 : 'text-heart-empty fill-heart-empty',
               animate && isFilled && 'animate-pulse-heart'
             )}
           />
         );
       })}
     </div>
   );
 }