 import React, { useEffect, useState } from 'react';
 import { useParams, useNavigate } from 'react-router-dom';
 import { GameHUD } from '@/components/game/GameHUD';
 import { NarrativeBox } from '@/components/game/NarrativeBox';
 import { ChoicePanel } from '@/components/game/ChoicePanel';
 import { DiceRoller } from '@/components/game/DiceRoller';
 import { MagicParticles } from '@/components/game/MagicParticles';
 import { getAdventure, updateAdventureStats } from '@/lib/storage';
 import { Adventure, GameChoice } from '@/types/game';
 import { ArrowLeft, Home } from 'lucide-react';
 import { cn } from '@/lib/utils';
 
 // Mock data for demo purposes - in production this comes from backend
 const mockNarrative = `Você está em uma floresta mágica, cercado por árvores brilhantes e criaturas encantadas. 
 
 À sua frente, há dois caminhos: um leva a uma caverna misteriosa com luzes piscando lá dentro, e outro segue por uma trilha de flores que brilham no escuro.
 
 Um pequeno gnomo aparece e diz: "Olá, aventureiro! Qual caminho você vai escolher?"`;
 
 const mockChoices: GameChoice[] = [
   { id: '1', texto: '🏔️ Entrar na caverna misteriosa', tipo: 'normal' },
   { id: '2', texto: '🌸 Seguir pela trilha de flores', tipo: 'normal' },
   { id: '3', texto: '🗣️ Conversar com o gnomo', tipo: 'normal' },
 ];
 
 export default function Gameplay() {
   const { uuid } = useParams<{ uuid: string }>();
   const navigate = useNavigate();
   
   const [adventure, setAdventure] = useState<Adventure | null>(null);
   const [narrative, setNarrative] = useState('');
   const [choices, setChoices] = useState<GameChoice[]>([]);
   const [showTypeInput, setShowTypeInput] = useState(true);
   const [showDice, setShowDice] = useState(true);
   const [isLoading, setIsLoading] = useState(false);
   const [isRollingDice, setIsRollingDice] = useState(false);
   const [diceResult, setDiceResult] = useState<number | null>(null);
   const [musicEnabled, setMusicEnabled] = useState(true);
 
   useEffect(() => {
     if (!uuid) {
       navigate('/');
       return;
     }
 
     const loadedAdventure = getAdventure(uuid);
     if (!loadedAdventure) {
       navigate('/');
       return;
     }
 
     setAdventure(loadedAdventure);
     
     // Load initial narrative - in production this would come from backend
     setNarrative(mockNarrative.replace('aventureiro', loadedAdventure.nome));
     setChoices(mockChoices);
   }, [uuid, navigate]);
 
   const handleChoice = (choiceId: string) => {
     console.log('Choice selected:', choiceId);
     setIsLoading(true);
     
     // Simulate backend response
     setTimeout(() => {
       setNarrative(`Você escolheu a opção ${choiceId}. Uma nova parte da história aparece aqui...
 
 Enquanto você avança, encontra um baú brilhante no chão. Parece haver algo especial dentro dele!`);
       
       setChoices([
         { id: 'a', texto: '📦 Abrir o baú', tipo: 'normal' },
         { id: 'b', texto: '👀 Olhar ao redor primeiro', tipo: 'normal' },
       ]);
       
       // Update stats example
       if (adventure) {
         const newMoedas = adventure.moedas + 5;
         updateAdventureStats(adventure.uuid, adventure.coracoes, newMoedas);
         setAdventure({ ...adventure, moedas: newMoedas });
       }
       
       setIsLoading(false);
     }, 1500);
   };
 
   const handleCustomInput = (text: string) => {
     console.log('Custom input:', text);
     setIsLoading(true);
     
     setTimeout(() => {
       setNarrative(`Você decidiu: "${text}"
 
 A história se adapta à sua escolha criativa! Coisas incríveis acontecem...`);
       setChoices([
         { id: 'continue', texto: '➡️ Continuar a aventura', tipo: 'normal' },
       ]);
       setIsLoading(false);
     }, 1500);
   };
 
   const handleDiceRoll = () => {
     setIsRollingDice(true);
     setDiceResult(null);
   };
 
   const handleDiceRollComplete = (result: number) => {
     setDiceResult(result);
     setIsRollingDice(false);
     
     // After showing result, update narrative
     setTimeout(() => {
       const resultText = result >= 15 
         ? `Você tirou ${result}! Incrível! 🎉 Sua ação foi um sucesso total!`
         : result >= 10
         ? `Você tirou ${result}. Conseguiu fazer o que queria, mas com alguma dificuldade.`
         : `Você tirou ${result}. 😅 As coisas não saíram como planejado...`;
       
       setNarrative(resultText + '\n\nO que você vai fazer agora?');
       setChoices([
         { id: 'try_again', texto: '🔄 Tentar algo diferente', tipo: 'normal' },
         { id: 'move_on', texto: '➡️ Seguir em frente', tipo: 'normal' },
       ]);
     }, 500);
   };
 
   const handleCloseDice = () => {
     setDiceResult(null);
   };
 
   if (!adventure) {
     return (
       <div className="min-h-screen flex items-center justify-center">
         <p className="font-fredoka text-game-lg text-foreground">Carregando...</p>
       </div>
     );
   }
 
   return (
     <div className="relative min-h-screen flex flex-col overflow-hidden">
       <MagicParticles count={15} />
 
       {/* Navigation buttons */}
       <div className="absolute top-4 left-4 z-20 flex gap-2">
         <button
           onClick={() => navigate('/')}
           className="p-3 rounded-xl bg-card/80 hover:bg-card transition-colors"
           title="Voltar ao início"
         >
           <Home className="w-5 h-5 text-foreground" />
         </button>
       </div>
 
       {/* HUD */}
       <GameHUD
         playerName={adventure.nome}
         hearts={adventure.coracoes}
         maxHearts={adventure.maxCoracoes}
         coins={adventure.moedas}
         musicEnabled={musicEnabled}
         onToggleMusic={() => setMusicEnabled(!musicEnabled)}
         className="relative z-10"
       />
 
       {/* Main game content */}
       <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-6 gap-6">
         {/* Narrative area */}
         <NarrativeBox
           text={narrative}
           className="w-full max-w-3xl relative z-10"
         />
 
         {/* Choices area */}
         <div className="w-full max-w-xl relative z-10">
           {isLoading ? (
             <div className="text-center py-8">
               <div className="inline-block w-8 h-8 border-4 border-magic-purple border-t-transparent rounded-full animate-spin" />
               <p className="mt-4 font-fredoka text-game-base text-muted-foreground">
                 A história está sendo escrita...
               </p>
             </div>
           ) : (
             <ChoicePanel
               choices={choices}
               showTypeInput={showTypeInput}
               showDice={showDice}
               onChoice={handleChoice}
               onCustomInput={handleCustomInput}
               onDiceRoll={handleDiceRoll}
               disabled={isLoading}
             />
           )}
         </div>
       </div>
 
       {/* Dice roller overlay */}
       <DiceRoller
         isRolling={isRollingDice}
         result={diceResult}
         onRollComplete={handleDiceRollComplete}
         onClose={handleCloseDice}
       />
     </div>
   );
 }