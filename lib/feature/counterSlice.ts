import { createSlice, CreateSliceOptions } from "@reduxjs/toolkit"
import { stat } from "fs";

interface couterNum{
    value: number
}

const initialState: couterNum={
    value: 0,
}

export const counterSlice = createSlice({
    name:"counter",
    initialState,
    reducers:{
        increment:(state)=>{
            state.value += 1;
        },
        decrement:(stat)=>{
            stat.value -= 1;
        }
    },
})
export const {increment, decrement} = counterSlice.actions
export default counterSlice.reducer



































