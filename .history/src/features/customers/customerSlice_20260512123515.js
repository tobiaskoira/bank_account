
const intitialStateCustomer = {
const initialStateCustomer = {
  name: "",
  nationalID: "",
  createdAt: "  ",
};

export default function customerReducer(state = intitialStateCustomer, action) {           
export default function customerReducer(state = initialStateCustomer, action) {           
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

export function createCustomer(name, nationalID) {             
    return { 
    type: "createCustomer",
    payload: {
    name,
    nationalID,
    createdAt: new Date().toISOString(),
  },

};
  } 
export function updateCustomer(name, nationalID) {
  return {
    type: "updateCustomer",
    payload: {
      name,
    
      nationalID,
    },
  };
}

