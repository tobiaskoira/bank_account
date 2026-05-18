import { combineReducers, createStore } from "redux";

import accountReducer from "./features/accounts/accountSlice";
import customerReducer from "./features/customers/customerSlice";




const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});

const store = createStore(accountReducer);
const store = createStore(rootReducer);

store.dispatch({ type: "deposit", amount: 1000 });

export default store;

