"use client";
import { decrement, increment } from "@/lib/feature/counterSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";

export default function StartPage(){
   
   const coun = useAppSelector((state)=>state.counter.value)
   const dispatch = useAppDispatch();

    return(

            <div className="flex flex-col items-center justify-center grep-8 h-screen">
                <h1>Counter: {coun}</h1>
                <div className="flex justify-center items-center grap-4 justify-b">
                    <button type="button" onClick={()=>dispatch(increment())}> Incresment </button>
                      <button type="button" onClick={()=>dispatch(decrement())}> Decrement </button>
                </div>
            </div>

    )
}