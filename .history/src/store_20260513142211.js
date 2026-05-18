import { combineReducers, createStore } from "redux";
import th
import accountReducer from "./features/accounts/accountSlice";
import customerReducer from "./features/customers/customerSlice";




const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});

const store = createStore(rootReducer);

store.dispatch({ type: "deposit", amount: 1000 });

export default store;
