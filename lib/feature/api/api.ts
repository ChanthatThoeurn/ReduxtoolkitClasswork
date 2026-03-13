import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import build from "next/dist/build";

export const fakeStoreApi = createApi({
    reducerPath:"productApi",
    baseQuery: fetchBaseQuery({
        baseUrl:process.env.NEXT_PUBLIC_API_URL
    }),
    tagTypes:["Products"],
    endpoints:()=>({})
})