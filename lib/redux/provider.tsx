"use client";
import React, { useRef } from "react";
import { AppStore, makeStore } from "./store";
import { Provider } from "react-redux";


export default function StoreProvide({children,}:{children: React.ReactNode}){
    const storeRef = useRef<AppStore | null>(null);
    if(!storeRef.current){
        storeRef.current = makeStore();
    }
    return <Provider store={storeRef.current}>{children}</Provider>
}