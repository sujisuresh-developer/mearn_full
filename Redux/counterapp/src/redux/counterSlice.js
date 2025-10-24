import { createSlice } from "@reduxjs/toolkit";

const counterSlice=createSlice({
    name:"counter",
    initialState:{
        count:0
    },

    reducers:{
        increment:(state)=>{
            state.count+=1
        },
        decrement:(state)=>{
            state.count -=1
        },
        reset:(state)=>{
            //state.count=0
            return {...state,count:0}
        },
        incrementByAmount:(state,actionByCounter)=>{
            state.count+=actionByCounter.payload
        }
    }
})

//.actions that are used for the components
export const {increment,decrement,reset,incrementByAmount}=counterSlice.actions
// .reducer that is used for store
export default counterSlice.reducer