 import React from 'react';
 import { cn } from '@/lib/utils';
 
 interface GameButtonProps {
   children: React.ReactNode;
   onClick?: () => void;
   variant?: 'primary' | 'secondary' | 'golden' | 'choice';
   size?: 'sm' | 'md' | 'lg';
   disabled?: boolean;
   className?: string;
   icon?: React.ReactNode;
 }
 
 export function GameButton({
   children,
   onClick,
   variant = 'primary',
   size = 'md',
   disabled = false,
   className,
   icon,
 }: GameButtonProps) {
   const baseStyles = `
     relative font-fredoka font-semibold
     transition-all duration-200 ease-out
     btn-press cursor-pointer
     disabled:opacity-50 disabled:cursor-not-allowed
     flex items-center justify-center gap-2
   `;
 
   const variantStyles = {
     primary: `
       bg-gradient-to-b from-magic-purple-glow to-magic-purple
       text-white
       pixel-border
       hover:from-magic-purple hover:to-magic-purple-glow
       magic-glow
     `,
     secondary: `
       bg-gradient-to-b from-magic-blue-glow to-magic-blue
       text-white
       pixel-border
       hover:from-magic-blue hover:to-magic-blue-glow
     `,
     golden: `
       bg-gradient-to-b from-magic-golden-glow to-magic-golden
       text-accent-foreground
       pixel-border-golden
       hover:from-magic-golden hover:to-magic-golden-glow
       golden-glow
     `,
     choice: `
       bg-gradient-to-b from-card to-muted
       text-foreground
       pixel-border
       hover:from-muted hover:to-card
       hover:magic-glow
     `,
   };
 
   const sizeStyles = {
     sm: 'px-4 py-2 text-game-sm rounded-lg',
     md: 'px-6 py-3 text-game-base rounded-xl',
     lg: 'px-8 py-4 text-game-lg rounded-2xl',
   };
 
   return (
     <button
       onClick={onClick}
       disabled={disabled}
       className={cn(
         baseStyles,
         variantStyles[variant],
         sizeStyles[size],
         className
       )}
     >
       {icon && <span className="flex-shrink-0">{icon}</span>}
       {children}
     </button>
   );
 }