import {applyMiddleware, legacy_createStore as createStore} from "redux";
import {accountReducer} from "../reducer/accountReducer.js";
import {loggerEnhancer} from "../enhancer/loggerEnhancer.js";
import {thunkEchancer} from "../enhancer/thunkEchancer.js";

const initialState = {
    balance: 0,
    quote: "Winter is coming..."
};

export const store = createStore(accountReducer,initialState, applyMiddleware(thunkEchancer, loggerEnhancer));