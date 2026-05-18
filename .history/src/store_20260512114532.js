import { combineReducers, createStore } from "redux";

import accountReducer from "./features/accounts/accountSlice";
import




const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});

const store = createStore(accountReducer);

store.dispatch({ type: "deposit", amount: 1000 });

