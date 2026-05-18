import { combineReducers, createStore } from "redux";

const intitialStateCustomer = {
  name: "",
  nationalID: "",
  createdAt: "  ",
};



function customerReducer(state = intitialStateCustomer, action) {           
    switch (action.type) {  

        case "createCustomer":
            return {
                ...state, 
                name: action.payload.name,
                nationalID: action.payload.nationalID,
                createdAt: action.payload.createdAt,
            }
        case "updateCustomer":
            return {
                ...state,
                name: action.payload.name,
                nationalID: action.payload.nationalID,
                }
        default:
            return state;
    } 
}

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

