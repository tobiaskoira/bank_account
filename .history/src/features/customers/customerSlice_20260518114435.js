import { createSlice } from "@reduxjs/toolkit";
const initialStateCustomer = {
  name: "",
  nationalID: "",
  createdAt: "  ",
};

const customerSlice = createSlice({
  name: "customer",
  initialState: initialStateCustomer,
  reducers: {
    createCustomer:{
      prepare(name, nationalID) {
        return {
          payload: {
            name,
            nationalID,
            createdAt: new Date().toISOString(),
          },
        };
      },
      reducer(state, action) {
        state.name = action.payload.name;
        state.nationalID = action.payload.nationalID;
        state.createdAt = action.payload.createdAt;
      }
    },
    updateCustomer(state, action) {
      state.name = action.payload.name;
      state.nationalID = action.payload.nationalID;
    },
  },
});

export const { createCustomer, updateCustomer } = customerSlice.actions;

export default customerSlice.reducer;

// function customerReducer(state = initialStateCustomer, action) {           
//     switch (action.type) {  

//         case "createCustomer":
//             return {
//                 ...state, 
//                 name: action.payload.name,
//                 nationalID: action.payload.nationalID,
//                 createdAt: action.payload.createdAt,
//             }
//         case "updateCustomer":
//             return {
//                 ...state,
//                 name: action.payload.name,
//                 nationalID: action.payload.nationalID,
//                 }
//         default:
//             return state;
//     } 
// }

// export function createCustomer(name, nationalID) {             
//     return { 
//     type: "createCustomer",
//     payload: {
//     name,
//     nationalID,
//     createdAt: new Date().toISOString(),
//   },

// };
//   } 
// export function updateCustomer(name, nationalID) {
//   return {
//     type: "updateCustomer",
//     payload: {
//       name,
//       nationalID,
//     },
//   };
// }
