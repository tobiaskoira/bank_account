
import { useSelector } from "react-redux";

function Customer() {
  return <h2>👋 Welcome, %NAME%</h2>;
  const customer = useSelector((state) => state.customer);
  console.log(customer);
  return (
    <div>
      <h2>👋 Welcome, {customer.name}</h2>
      <p>National ID: {customer.nationalID}</p>
      <p>Created At: {customer.createdAt}</p>
    </div>
  );
}

export default Customer;
