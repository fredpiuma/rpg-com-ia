 import React from 'react';
 import { cn } from '@/lib/utils';
 
 interface MagicParticlesProps {
   className?: string;
   count?: number;
 }
 
 export function MagicParticles({ className, count = 20 }: MagicParticlesProps) {
   return (
     <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
       {Array.from({ length: count }).map((_, i) => (
         <div
           key={i}
           className="absolute w-2 h-2 rounded-full bg-magic-golden/60 animate-float"
           style={{
             left: `${Math.random() * 100}%`,
             top: `${Math.random() * 100}%`,
             animationDelay: `${Math.random() * 3}s`,
             animationDuration: `${3 + Math.random() * 2}s`,
             transform: `scale(${0.5 + Math.random() * 0.5})`,
           }}
         />
       ))}
     </div>
   );
 }