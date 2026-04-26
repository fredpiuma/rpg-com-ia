 import React, { useState } from 'react';
 import { cn } from '@/lib/utils';
 import { GameButton } from './GameButton';
 import { GameChoice } from '@/types/game';
 import { Dices, Pencil, Sparkles } from 'lucide-react';
 import { Textarea } from '@/components/ui/textarea';
 
 interface ChoicePanelProps {
   choices: GameChoice[];
   showTypeInput: boolean;
   showDice: boolean;
   onChoice: (choiceId: string) => void;
   onCustomInput: (text: string) => void;
   onDiceRoll: () => void;
   disabled?: boolean;
   className?: string;
 }
 
 export function ChoicePanel({
   choices,
   showTypeInput,
   showDice,
   onChoice,
   onCustomInput,
   onDiceRoll,
   disabled = false,
   className,
 }: ChoicePanelProps) {
   const [isTyping, setIsTyping] = useState(false);
   const [customText, setCustomText] = useState('');
 
   const handleSubmitCustom = () => {
     if (customText.trim()) {
       onCustomInput(customText.trim());
       setCustomText('');
       setIsTyping(false);
     }
   };
 
   if (isTyping) {
     return (
       <div className={cn('w-full space-y-4', className)}>
         <Textarea
           value={customText}
           onChange={(e) => setCustomText(e.target.value)}
           placeholder="Digite sua ideia aqui..."
           className={cn(
             'w-full min-h-[100px] p-4',
             'font-fredoka text-game-base',
             'bg-card/80 border-2 border-magic-purple/50',
             'focus:border-magic-golden focus:ring-magic-golden/30',
             'placeholder:text-muted-foreground/60',
             'rounded-xl'
           )}
           autoFocus
         />
         <div className="flex gap-3">
           <GameButton
             variant="secondary"
             size="md"
             onClick={() => setIsTyping(false)}
             className="flex-1"
           >
             Voltar
           </GameButton>
           <GameButton
             variant="golden"
             size="md"
             onClick={handleSubmitCustom}
             disabled={!customText.trim()}
             className="flex-1"
             icon={<Sparkles className="w-5 h-5" />}
           >
             Enviar
           </GameButton>
         </div>
       </div>
     );
   }
 
   return (
     <div className={cn('w-full space-y-3', className)}>
       {/* Dynamic choice buttons from backend */}
       {choices.map((choice) => (
         <GameButton
           key={choice.id}
           variant="choice"
           size="lg"
           onClick={() => onChoice(choice.id)}
           disabled={disabled}
           className="w-full"
         >
           {choice.texto}
         </GameButton>
       ))}
 
       {/* Special action buttons */}
       <div className="flex gap-3 mt-4">
         {showTypeInput && (
           <GameButton
             variant="secondary"
             size="md"
             onClick={() => setIsTyping(true)}
             disabled={disabled}
             className="flex-1"
             icon={<Pencil className="w-5 h-5" />}
           >
             Digitar minha ideia
           </GameButton>
         )}
 
         {showDice && (
           <GameButton
             variant="golden"
             size="md"
             onClick={onDiceRoll}
             disabled={disabled}
             className="flex-1"
             icon={<Dices className="w-5 h-5" />}
           >
             Rolar o Dado
           </GameButton>
         )}
       </div>
     </div>
   );
 }