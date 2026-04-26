 import React, { useState, useEffect } from 'react';
 import { cn } from '@/lib/utils';
 import { ScrollArea } from '@/components/ui/scroll-area';
 
 interface NarrativeBoxProps {
   text: string;
   className?: string;
   typewriterSpeed?: number;
 }
 
 export function NarrativeBox({ text, className, typewriterSpeed = 30 }: NarrativeBoxProps) {
   const [displayedText, setDisplayedText] = useState('');
   const [isTyping, setIsTyping] = useState(false);
 
   useEffect(() => {
     if (!text) {
       setDisplayedText('');
       return;
     }
 
     setIsTyping(true);
     setDisplayedText('');
     let currentIndex = 0;
 
     const interval = setInterval(() => {
       if (currentIndex < text.length) {
         setDisplayedText(text.slice(0, currentIndex + 1));
         currentIndex++;
       } else {
         setIsTyping(false);
         clearInterval(interval);
       }
     }, typewriterSpeed);
 
     return () => clearInterval(interval);
   }, [text, typewriterSpeed]);
 
   const skipTyping = () => {
     if (isTyping) {
       setDisplayedText(text);
       setIsTyping(false);
     }
   };
 
   return (
     <div
       onClick={skipTyping}
       className={cn(
         'relative w-full',
         'parchment-bg pixel-border rounded-2xl',
         'p-6 md:p-8',
         'magic-glow',
         isTyping && 'cursor-pointer',
         className
       )}
     >
       {/* Decorative corners */}
       <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-magic-golden opacity-60" />
       <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-magic-golden opacity-60" />
       <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-magic-golden opacity-60" />
       <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-magic-golden opacity-60" />
 
       <ScrollArea className="h-[200px] md:h-[280px] w-full">
         <p className="font-fredoka text-game-base md:text-game-lg text-foreground leading-relaxed whitespace-pre-wrap">
           {displayedText}
           {isTyping && (
             <span className="inline-block w-2 h-5 ml-1 bg-magic-golden animate-pulse" />
           )}
         </p>
       </ScrollArea>
 
       {isTyping && (
         <p className="absolute bottom-2 right-4 text-muted-foreground text-sm font-fredoka animate-pulse">
           Toque para pular...
         </p>
       )}
     </div>
   );
 }