 import React, { useState } from 'react';
 import { useNavigate } from 'react-router-dom';
 import { GameButton } from '@/components/game/GameButton';
 import { MagicParticles } from '@/components/game/MagicParticles';
 import { Textarea } from '@/components/ui/textarea';
 import { Sparkles, ArrowLeft, Rocket, Crown, Ghost, Sword } from 'lucide-react';
 import { cn } from '@/lib/utils';
 import { Adventure } from '@/types/game';
 import { saveAdventure } from '@/lib/storage';
 import { v4 as uuidv4 } from 'uuid';
 
 const themeExamples = [
   { icon: Sword, text: 'Dragões', color: 'text-destructive' },
   { icon: Crown, text: 'Princesas', color: 'text-magic-golden' },
   { icon: Rocket, text: 'Espaço', color: 'text-magic-blue' },
   { icon: Ghost, text: 'Fantasmas', color: 'text-magic-purple' },
 ];
 
 export default function ThemeSelection() {
   const navigate = useNavigate();
   const [tema, setTema] = useState('');
   const [isStarting, setIsStarting] = useState(false);
 
   const nome = sessionStorage.getItem('temp_nome') || 'Aventureiro';
   const idade = parseInt(sessionStorage.getItem('temp_idade') || '7');
 
   const handleStartAdventure = async () => {
     if (!tema.trim() || isStarting) return;
 
     setIsStarting(true);
 
     // In a real app, this would call the backend to get UUID
     // For now, generate locally
     const uuid = uuidv4();
 
     const adventure: Adventure = {
       uuid,
       nome,
       idade,
       tema: tema.trim(),
       coracoes: 10,
       maxCoracoes: 10,
       moedas: 0,
       createdAt: new Date().toISOString(),
       lastPlayedAt: new Date().toISOString(),
     };
 
     saveAdventure(adventure);
 
     // Clear temp storage
     sessionStorage.removeItem('temp_nome');
     sessionStorage.removeItem('temp_idade');
 
     // Navigate to gameplay
     navigate(`/jogar/${uuid}`);
   };
 
   const selectExample = (text: string) => {
     setTema(text);
   };
 
   return (
     <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
       <MagicParticles count={25} />
 
       {/* Back button */}
       <button
         onClick={() => navigate('/criar-personagem')}
         className="absolute top-4 left-4 p-3 rounded-xl bg-card/50 hover:bg-card transition-colors z-20"
       >
         <ArrowLeft className="w-6 h-6 text-foreground" />
       </button>
 
       {/* Welcome message */}
       <div className="relative z-10 text-center mb-8 animate-float">
         <p className="font-fredoka text-game-lg text-magic-golden mb-2">
           Olá, {nome}! ✨
         </p>
         <h1 className="font-fredoka font-bold text-game-2xl md:text-game-3xl text-foreground">
           Sobre o que você quer jogar?
         </h1>
       </div>
 
       {/* Theme input */}
       <div className="relative z-10 w-full max-w-lg space-y-6">
         <Textarea
           value={tema}
           onChange={(e) => setTema(e.target.value)}
           placeholder="Digite sua ideia aqui... Ex: Uma aventura com dragões e magia!"
           className={cn(
             'w-full min-h-[120px] p-6',
             'font-fredoka text-game-lg',
             'bg-card/80 border-2 border-magic-purple/50',
             'focus:border-magic-golden focus:ring-magic-golden/30',
             'placeholder:text-muted-foreground/60',
             'rounded-xl resize-none'
           )}
           maxLength={200}
         />
 
         {/* Quick examples */}
         <div className="text-center">
           <p className="font-fredoka text-game-sm text-muted-foreground mb-3">
             Ou escolha uma ideia:
           </p>
           <div className="flex flex-wrap justify-center gap-3">
             {themeExamples.map(({ icon: Icon, text, color }) => (
               <button
                 key={text}
                 onClick={() => selectExample(text)}
                 className={cn(
                   'flex items-center gap-2 px-4 py-2 rounded-xl',
                   'bg-card/60 hover:bg-card border border-muted',
                   'transition-all duration-200 btn-press',
                   'font-fredoka text-game-sm'
                 )}
               >
                 <Icon className={cn('w-5 h-5', color)} />
                 <span className="text-foreground">{text}</span>
               </button>
             ))}
           </div>
         </div>
 
         {/* Start button */}
         <GameButton
           variant="golden"
           size="lg"
           onClick={handleStartAdventure}
           disabled={!tema.trim() || isStarting}
           className="w-full mt-6"
           icon={<Sparkles className="w-6 h-6" />}
         >
           {isStarting ? 'Preparando...' : '✨ Começar Aventura! ✨'}
         </GameButton>
       </div>
     </div>
   );
 }