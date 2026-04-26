 import React from 'react';
 import { useNavigate } from 'react-router-dom';
 import { GameButton } from '@/components/game/GameButton';
 import { MagicParticles } from '@/components/game/MagicParticles';
 import { getAdventures, deleteAdventure } from '@/lib/storage';
 import { Adventure } from '@/types/game';
 import { Sparkles, Play, Trash2, Heart, Coins } from 'lucide-react';
 import { cn } from '@/lib/utils';
 
 export default function Welcome() {
   const navigate = useNavigate();
   const [adventures, setAdventures] = React.useState<Adventure[]>([]);
 
   React.useEffect(() => {
     setAdventures(getAdventures());
   }, []);
 
   const handleNewAdventure = () => {
     navigate('/criar-personagem');
   };
 
   const handleContinueAdventure = (uuid: string) => {
     navigate(`/jogar/${uuid}`);
   };
 
   const handleDeleteAdventure = (uuid: string, e: React.MouseEvent) => {
     e.stopPropagation();
     if (confirm('Tem certeza que quer apagar essa aventura?')) {
       deleteAdventure(uuid);
       setAdventures(getAdventures());
     }
   };
 
   return (
     <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
       <MagicParticles count={30} />
 
       {/* Logo / Title */}
       <div className="relative z-10 text-center mb-12 animate-float">
         <div className="flex items-center justify-center gap-3 mb-4">
           <Sparkles className="w-10 h-10 text-magic-golden animate-sparkle" />
           <h1 className="font-fredoka font-bold text-game-3xl md:text-[4rem] text-foreground">
             RPG Aventura
           </h1>
           <Sparkles className="w-10 h-10 text-magic-golden animate-sparkle" style={{ animationDelay: '0.5s' }} />
         </div>
         <p className="font-fredoka text-game-lg text-magic-purple-glow">
           ✨ Crie sua própria história mágica! ✨
         </p>
       </div>
 
       {/* Main Actions */}
       <div className="relative z-10 w-full max-w-md space-y-6">
         <GameButton
           variant="golden"
           size="lg"
           onClick={handleNewAdventure}
           className="w-full"
           icon={<Play className="w-6 h-6" />}
         >
           Nova Aventura
         </GameButton>
 
         {/* Saved Adventures */}
         {adventures.length > 0 && (
           <div className="mt-8">
             <h2 className="font-fredoka text-game-lg text-foreground mb-4 text-center">
               📖 Aventuras Salvas
             </h2>
             <div className="space-y-3">
               {adventures.map((adventure) => (
                 <div
                   key={adventure.uuid}
                   onClick={() => handleContinueAdventure(adventure.uuid)}
                   className={cn(
                     'relative p-4 rounded-xl cursor-pointer',
                     'bg-card/80 pixel-border',
                     'hover:bg-card transition-colors',
                     'group'
                   )}
                 >
                   <div className="flex items-center justify-between">
                     <div>
                       <h3 className="font-fredoka font-semibold text-game-base text-foreground">
                         {adventure.nome}
                       </h3>
                       <p className="font-fredoka text-game-sm text-muted-foreground">
                         {adventure.tema}
                       </p>
                     </div>
                     <div className="flex items-center gap-3">
                       <div className="flex items-center gap-1">
                         <Heart className="w-4 h-4 text-heart-full fill-heart-full" />
                         <span className="text-sm text-muted-foreground">
                           {adventure.coracoes}/{adventure.maxCoracoes}
                         </span>
                       </div>
                       <div className="flex items-center gap-1">
                         <Coins className="w-4 h-4 text-magic-golden" />
                         <span className="text-sm text-muted-foreground">
                           {adventure.moedas}
                         </span>
                       </div>
                       <button
                         onClick={(e) => handleDeleteAdventure(adventure.uuid, e)}
                         className="p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/20 text-destructive"
                         aria-label="Apagar aventura"
                       >
                         <Trash2 className="w-4 h-4" />
                       </button>
                     </div>
                   </div>
                 </div>
               ))}
             </div>
           </div>
         )}
       </div>
     </div>
   );
 }