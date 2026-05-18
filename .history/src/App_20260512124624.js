import CreateCustomer from "./features/customers/CreateCustomer";
import Customer from "./features/customers/Customer";
import AccountOperations from "./features/accounts/AccountOperations";
import BalanceDisplay from "./features/accounts/BalanceDisplay";
import { useSelector } from "react-redux";

function App() {
  const customer = useSelector((state) => state.customer.name);
  return (
    <div>
      <h1>🏦 The React-Redux Bank ⚛️</h1>
      {customer === "" ? ()
      
      <h2>Welcome back, {customer}</h2> : ()
      <><h2>Please create a customer</h2>
      <CreateCustomer />
      <Customer />
      <AccountOperations />
      <BalanceDisplay /></>}
    </div>
  );
}

export default App;
