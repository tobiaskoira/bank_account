
import { useSelector } from "react-redux";

function Customer() {
  
  const customer = useSelector((state) => state.customer);

  return (
    <div>
      <h2>👋 Welcome, {customer.name}</h2>
      <p>National ID: {customer.nationalID}</p>
      <p>Created At: {customer.createdAt}</p>
    </div>
  );
}

export default Customer;
