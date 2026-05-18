import { combineReducers, createStore } from "redux";
    
const initialStateAccount = {
 balance: 0,
  loan: 0,
  loanPurpose: "",
};
const intitialStateCustomer = {
  name: "",
  nationalID: "",
  createdAt: "  ",
};

const accountReducer = (state = initialStateAccount, action) => {
  switch (action.type) {
    case "deposit":
      return {
        ...state,
        balance: state.balance + action.amount,
      };
    case "withdraw":
      return {
        ...state,
        balance: state.balance - action.amount,
      };    
    case "requestLoan":
      if (state.loan > 0) return state;
      return {
        ...state,
        loan: action.amount,
        loanPurpose: action.purpose,
      };
    case "payLoan":
      return {
        ...state,
        loan: state.loan - action.amount,
        loanPurpose: "",
      };
    default:
      return state;
  }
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
const store = createStore(rootReducer);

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

