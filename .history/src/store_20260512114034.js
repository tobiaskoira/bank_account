import { combineReducers, createStore } from "redux";






const rootReducer = combineReducers({
  account: accountReducer,
  customer: customerReducer,
});

const store = createStore(accountReducer);

store.dispatch({ type: "deposit", amount: 1000 });

function createCustomer(name, nationalID) {             
    return { 
    type: "createCustomer",
    payload: {
    name,
    nationalID,
    createdAt: new Date().toISOString(),
  },

};
  } 
function updateCustomer(name, nationalID) {
  return {
    type: "updateCustomer",
    payload: {
      name,
    
    },
  };
}

