import { createContext, useContext, useMemo, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import type { GameAction, GameState, GameStore } from './state';
import type { GameData } from '../game-types';
import { getGameStore } from './state';
import { createGameplay } from './gameplay';
import type { GameplayData } from './gameplay';
interface GameContextValue { state:GameState;dispatch:(action:GameAction)=>GameState;persist:()=>void;gameplay:ReturnType<typeof createGameplay>;data:GameData }
const GameContext=createContext<GameContextValue|null>(null);
export function GameProvider({children,store=getGameStore(),data}:{children:ReactNode;store?:GameStore;data:GameData}){
 const state=useSyncExternalStore(store.subscribe,store.getState,store.getState);
 const gameplay=useMemo(()=>createGameplay(data as unknown as GameplayData,store),[data,store]);
 const value=useMemo(()=>({state,dispatch:store.dispatch,persist:store.persist,gameplay,data}),[state,store,gameplay,data]);
 return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
export function useGame(){const value=useContext(GameContext);if(!value)throw new Error('useGame phải được gọi bên trong GameProvider');return value;}
