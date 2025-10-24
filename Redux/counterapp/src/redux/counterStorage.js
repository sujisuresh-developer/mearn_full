import {configureStore} from "@reduxjs/toolkit";
//counterSliceReducer is a random name that given because counterslice as export as a default.
import counterSliceReducer from "./counterSlice"

const counterStorage=configureStore({
    reducer:{
        //state updating reducer

        counterReducer:counterSliceReducer

    }

})
export default counterStorage