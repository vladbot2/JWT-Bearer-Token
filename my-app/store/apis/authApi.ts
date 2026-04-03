import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {BASE_URL} from "@/constants/urls";
import {IAuthResponse} from "@/types/IAuthResponse";

interface ILoginRequest {
    email: string;
    password: string;
}

export const authApi = createApi({
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({baseUrl: `${BASE_URL}/api/Auth`}),
    endpoints: (builder) => ({
        login: builder.mutation<IAuthResponse, ILoginRequest>({
            query: (body) => ({
                url: "",
                method: "POST",
                body,
            }),
        }),
    }),
});

export const {useLoginMutation} = authApi;
