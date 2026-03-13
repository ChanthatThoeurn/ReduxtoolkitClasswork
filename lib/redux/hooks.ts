import { TypedUseSelectorHook, useDispatch, useSelector, useStore } from "react-redux";
import { RootState, Appdipatch, AppStore } from "./store";

export const useAppDispatch = () => useDispatch<Appdipatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppStore = () => useStore<AppStore>();