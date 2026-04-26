 import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
 import { Adventure, GameState, GameChoice, AudioSettings } from '@/types/game';
 import { saveAdventure, updateAdventureStats, getAudioSettings, saveAudioSettings } from '@/lib/storage';
 
 interface GameContextType {
   gameState: GameState;
   audioSettings: AudioSettings;
   setCurrentAdventure: (adventure: Adventure | null) => void;
   updateNarrative: (text: string, choices: GameChoice[], showType: boolean, showDice: boolean) => void;
   updateStats: (coracoes: number, moedas: number) => void;
   setLoading: (loading: boolean) => void;
   startDiceRoll: () => void;
   finishDiceRoll: (result: number) => void;
   toggleMusic: () => void;
   toggleSfx: () => void;
   setVolume: (volume: number) => void;
   resetGame: () => void;
 }
 
 const GameContext = createContext<GameContextType | undefined>(undefined);
 
 const initialGameState: GameState = {
   currentAdventure: null,
   narrativeText: '',
   choices: [],
   showTypeInput: false,
   showDice: false,
   isLoading: false,
   isRollingDice: false,
   diceResult: null,
 };
 
 export function GameProvider({ children }: { children: ReactNode }) {
   const [gameState, setGameState] = useState<GameState>(initialGameState);
   const [audioSettings, setAudioSettings] = useState<AudioSettings>(getAudioSettings());
 
   const setCurrentAdventure = useCallback((adventure: Adventure | null) => {
     setGameState(prev => ({ ...prev, currentAdventure: adventure }));
     if (adventure) {
       saveAdventure(adventure);
     }
   }, []);
 
   const updateNarrative = useCallback((
     text: string,
     choices: GameChoice[],
     showType: boolean,
     showDice: boolean
   ) => {
     setGameState(prev => ({
       ...prev,
       narrativeText: text,
       choices,
       showTypeInput: showType,
       showDice: showDice,
       isLoading: false,
     }));
   }, []);
 
   const updateStats = useCallback((coracoes: number, moedas: number) => {
     setGameState(prev => {
       if (prev.currentAdventure) {
         const updated = {
           ...prev.currentAdventure,
           coracoes,
           moedas,
         };
         updateAdventureStats(updated.uuid, coracoes, moedas);
         return { ...prev, currentAdventure: updated };
       }
       return prev;
     });
   }, []);
 
   const setLoading = useCallback((loading: boolean) => {
     setGameState(prev => ({ ...prev, isLoading: loading }));
   }, []);
 
   const startDiceRoll = useCallback(() => {
     setGameState(prev => ({ ...prev, isRollingDice: true, diceResult: null }));
   }, []);
 
   const finishDiceRoll = useCallback((result: number) => {
     setGameState(prev => ({ ...prev, isRollingDice: false, diceResult: result }));
   }, []);
 
   const toggleMusic = useCallback(() => {
     setAudioSettings(prev => {
       const updated = { ...prev, musicEnabled: !prev.musicEnabled };
       saveAudioSettings(updated);
       return updated;
     });
   }, []);
 
   const toggleSfx = useCallback(() => {
     setAudioSettings(prev => {
       const updated = { ...prev, sfxEnabled: !prev.sfxEnabled };
       saveAudioSettings(updated);
       return updated;
     });
   }, []);
 
   const setVolume = useCallback((volume: number) => {
     setAudioSettings(prev => {
       const updated = { ...prev, volume };
       saveAudioSettings(updated);
       return updated;
     });
   }, []);
 
   const resetGame = useCallback(() => {
     setGameState(initialGameState);
   }, []);
 
   return (
     <GameContext.Provider
       value={{
         gameState,
         audioSettings,
         setCurrentAdventure,
         updateNarrative,
         updateStats,
         setLoading,
         startDiceRoll,
         finishDiceRoll,
         toggleMusic,
         toggleSfx,
         setVolume,
         resetGame,
       }}
     >
       {children}
     </GameContext.Provider>
   );
 }
 
 export function useGame() {
   const context = useContext(GameContext);
   if (context === undefined) {
     throw new Error('useGame must be used within a GameProvider');
   }
   return context;
 }