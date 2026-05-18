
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