import {thunk} from "redux-thunk"
import { combineReducers, legacy_createStore, applyMiddleware } from "redux"
import authReducer from "./Authh/Reducer"
import coinReducer from "./coin/Reducer"
import { configureStore } from "@reduxjs/toolkit"
import WalletReducer from "./wallet/WalletReducer"
import WithdrawlReducer from "./withdrawl/WithdrawlReducer"
import orderReducer from "./order/OrderReducer"
import AssetReducer from "./Asset/AssetReducer"
import WatchlistReducer from "./watchlist/WatchlistReducer"
import ChatbotReducer from "./Chatbot/ChatbotReducer"

// const rootReducer = combineReducers({
//   auth: authReducer,
//   coin: coinReducer
// })

// export const store = legacy_createStore(
//   rootReducer,
//   applyMiddleware(thunk)
// )

export const store = configureStore({
    reducer: {
        auth: authReducer,
        coin: coinReducer,
        wallet: WalletReducer,
        withdrawl: WithdrawlReducer,
        order: orderReducer,
        asset: AssetReducer,
        watchlist: WatchlistReducer,
        chatbot: ChatbotReducer
    }
})