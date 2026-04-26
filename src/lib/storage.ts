 // Local storage utilities for game data
 
 import { Adventure, AudioSettings } from '@/types/game';
 
 const ADVENTURES_KEY = 'rpg_adventures';
 const AUDIO_SETTINGS_KEY = 'rpg_audio_settings';
 
 // Adventures
 export const getAdventures = (): Adventure[] => {
   try {
     const data = localStorage.getItem(ADVENTURES_KEY);
     return data ? JSON.parse(data) : [];
   } catch {
     return [];
   }
 };
 
 export const saveAdventure = (adventure: Adventure): void => {
   const adventures = getAdventures();
   const existingIndex = adventures.findIndex(a => a.uuid === adventure.uuid);
   
   if (existingIndex >= 0) {
     adventures[existingIndex] = adventure;
   } else {
     adventures.push(adventure);
   }
   
   localStorage.setItem(ADVENTURES_KEY, JSON.stringify(adventures));
 };
 
 export const getAdventure = (uuid: string): Adventure | null => {
   const adventures = getAdventures();
   return adventures.find(a => a.uuid === uuid) || null;
 };
 
 export const deleteAdventure = (uuid: string): void => {
   const adventures = getAdventures().filter(a => a.uuid !== uuid);
   localStorage.setItem(ADVENTURES_KEY, JSON.stringify(adventures));
 };
 
 export const updateAdventureStats = (uuid: string, coracoes: number, moedas: number): void => {
   const adventure = getAdventure(uuid);
   if (adventure) {
     adventure.coracoes = coracoes;
     adventure.moedas = moedas;
     adventure.lastPlayedAt = new Date().toISOString();
     saveAdventure(adventure);
   }
 };
 
 // Audio Settings
 export const getAudioSettings = (): AudioSettings => {
   try {
     const data = localStorage.getItem(AUDIO_SETTINGS_KEY);
     return data ? JSON.parse(data) : { musicEnabled: true, sfxEnabled: true, volume: 0.7 };
   } catch {
     return { musicEnabled: true, sfxEnabled: true, volume: 0.7 };
   }
 };
 
 export const saveAudioSettings = (settings: AudioSettings): void => {
   localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify(settings));
 };