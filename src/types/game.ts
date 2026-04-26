 // Game types for RPG Adventure
 
 export interface Adventure {
   uuid: string;
   nome: string;
   idade: number;
   tema: string;
   coracoes: number;
   maxCoracoes: number;
   moedas: number;
   createdAt: string;
   lastPlayedAt: string;
 }
 
 export interface GameChoice {
   id: string;
   texto: string;
   tipo: 'normal' | 'digitar' | 'dado';
 }
 
 export interface BackendResponse {
   textoNarrativo: string;
   escolhas: GameChoice[];
   mostrarDigitar: boolean;
   mostrarDado: boolean;
   coracoes: number;
   maxCoracoes: number;
   moedas: number;
   fimDeJogo?: boolean;
   vitoria?: boolean;
 }
 
 export interface GameState {
   currentAdventure: Adventure | null;
   narrativeText: string;
   choices: GameChoice[];
   showTypeInput: boolean;
   showDice: boolean;
   isLoading: boolean;
   isRollingDice: boolean;
   diceResult: number | null;
 }
 
 export interface AudioSettings {
   musicEnabled: boolean;
   sfxEnabled: boolean;
   volume: number;
 }