 import React, { useState } from 'react';
 import { useNavigate } from 'react-router-dom';
 import { GameButton } from '@/components/game/GameButton';
 import { MagicParticles } from '@/components/game/MagicParticles';
 import { Input } from '@/components/ui/input';
 import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';
 import { cn } from '@/lib/utils';
 
 export default function CharacterCreation() {
   const navigate = useNavigate();
   const [nome, setNome] = useState('');
   const [idade, setIdade] = useState<number | null>(null);
 
   const idades = [6, 7, 8, 9];
 
   const handleContinue = () => {
     if (nome.trim() && idade) {
       // Store temporarily and go to theme selection
       sessionStorage.setItem('temp_nome', nome.trim());
       sessionStorage.setItem('temp_idade', idade.toString());
       navigate('/escolher-tema');
     }
   };
 
   const canContinue = nome.trim().length >= 2 && idade !== null;
 
   return (
     <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
       <MagicParticles count={20} />
 
       {/* Back button */}
       <button
         onClick={() => navigate('/')}
         className="absolute top-4 left-4 p-3 rounded-xl bg-card/50 hover:bg-card transition-colors z-20"
       >
         <ArrowLeft className="w-6 h-6 text-foreground" />
       </button>
 
       {/* Welcome message */}
       <div className="relative z-10 text-center mb-10 animate-float">
         <div className="flex items-center justify-center gap-2 mb-3">
           <Sparkles className="w-8 h-8 text-magic-golden" />
           <h1 className="font-fredoka font-bold text-game-2xl md:text-game-3xl text-foreground">
             Quem é você?
           </h1>
           <Sparkles className="w-8 h-8 text-magic-golden" />
         </div>
         <p className="font-fredoka text-game-base text-muted-foreground">
           Vamos começar sua aventura mágica!
         </p>
       </div>
 
       {/* Form */}
       <div className="relative z-10 w-full max-w-md space-y-8">
         {/* Name input */}
         <div className="space-y-3">
           <label className="font-fredoka text-game-lg text-foreground block text-center">
             Qual é o seu nome?
           </label>
           <Input
             type="text"
             value={nome}
             onChange={(e) => setNome(e.target.value)}
             placeholder="Digite seu nome..."
             className={cn(
               'w-full h-14 px-6',
               'font-fredoka text-game-lg text-center',
               'bg-card/80 border-2 border-magic-purple/50',
               'focus:border-magic-golden focus:ring-magic-golden/30',
               'placeholder:text-muted-foreground/60',
               'rounded-xl'
             )}
             maxLength={20}
           />
         </div>
 
         {/* Age selector */}
         <div className="space-y-3">
           <label className="font-fredoka text-game-lg text-foreground block text-center">
             Quantos anos você tem?
           </label>
           <div className="flex justify-center gap-3">
             {idades.map((i) => (
               <button
                 key={i}
                 onClick={() => setIdade(i)}
                 className={cn(
                   'w-16 h-16 rounded-xl font-fredoka font-bold text-game-xl',
                   'transition-all duration-200 btn-press',
                   'border-4',
                   idade === i
                     ? 'bg-magic-golden text-accent-foreground border-magic-golden-glow golden-glow'
                     : 'bg-card text-foreground border-muted hover:border-magic-purple'
                 )}
               >
                 {i}
               </button>
             ))}
           </div>
         </div>
 
         {/* Continue button */}
         <GameButton
           variant="primary"
           size="lg"
           onClick={handleContinue}
           disabled={!canContinue}
           className="w-full mt-8"
           icon={<ArrowRight className="w-6 h-6" />}
         >
           Continuar
         </GameButton>
       </div>
     </div>
   );
 }