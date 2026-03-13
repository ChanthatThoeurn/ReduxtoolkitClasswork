import { configureStore } from "@reduxjs/toolkit"
import counterReduxcer from"../feature/counterSlice"
import countRe from"../feature/counterSlice"
import { RetryOptions } from "@reduxjs/toolkit/query"
import { productApi } from "../productsApi/productsApi"

// export const makeStore = ()=>{
//     return configureStore({
//         reducer:{
//             counter: counterReduxcer,
//         }
//     })
// }

// export type AppStore = ReturnType<typeof makeStore>;
// export type RootState = ReturnType<AppStore["getState"]>;
// export type Appdipatch = ReturnType<AppStore["dispatch"]>;

export const makeStore = ()=>{
    return configureStore({
        reducer: {
           counter: countRe,
           [productApi.reducerPath]: productApi.reducer
        },
        middleware: (getdefaultMiddleware) =>
            getdefaultMiddleware().concat(productApi.middleware)
    })
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>
export type Appdipatch = AppStore["dispatch"];