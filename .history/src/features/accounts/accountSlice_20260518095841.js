import { createSlice } from "@reduxjs/toolkit";    
const initialState
 = {
 balance: 0,
  loan: 0,
  loanPurpose: "",
  currency: "USD",
};
createSlice({
  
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