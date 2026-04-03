import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {IAuthResponse} from "@/types/IAuthResponse";

interface AuthState {
    user: IAuthResponse | null;
}

const initialState: AuthState = {
    user: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setCredentials: (state, action: PayloadAction<IAuthResponse>) => {
            state.user = action.payload;
        },
        logout: (state) => {
            state.user = null;
        },
    },
});

export const {setCredentials, logout} = authSlice.actions;

export default authSlice.reducer;
