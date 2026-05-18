const initialState = {
 balance: 0,
  loan: 0,
  loanPurpose: "",
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "deposit":
      return {
        ...state,
        balance: state.balance + action.amount,
      };
      
};

