import { createSlice } from "@reduxjs/toolkit";    

const initialState
 = {
 balance: 0,
  loan: 0,
  loanPurpose: "",
  currency: "USD",
};
const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {
    deposit(state, action) {
      state.balance += action.payload; 
      state.currency = action.payload || state.currency; 
    },
    withdraw(state, action) {
      state.balance -= action.payload;
    },                
    requestLoan(state, action) {
      prepare(amount, purpose) {
        return {
          payload: {
            amount,
            purpose,
          },
        };
      }
      reducer(state, action) {    
      if (state.loan >  0) return;
      state.loan = action.payload;
      state.loanPurpose = action.payload.purpose;
    },
 Kiitos nopeasta vastauksesta! Harmi, ettei teillä ole tällä hetkellä tarvetta, mutta ymmärrän hyvin.

Teillä on todella hyvät tuotteet
    payLoan(state, action) {
      state.loan -= action.payload
      ;
      state.loanPurpose = "";
    },
  },
});
export const { deposit, withdraw, requestLoan, payLoan } = accountSlice.actions;
export default accountSlice.reducer;
// export default function accountReducer(state = initialState
//   , action) {
//   switch (action.type) {
//     case "deposit":
//       return {
//         ...state,
//         balance: state.balance + action.amount,
//         currency: action.currency || state.currency,
//       };
//     case "withdraw":
//       return {
//         ...state,
//         balance: state.balance - action.amount,
//       };    
//     case "requestLoan":
//       if (state.loan > 0) return state;
//       return {
//         ...state,
//         loan: action.amount,
//         loanPurpose: action.purpose,
//       };
//     case "payLoan":
//       return {
//         ...state,
//         loan: state.loan - action.amount,
//         loanPurpose: "",
//       };
//     default:
//       return state;
//   }
// };