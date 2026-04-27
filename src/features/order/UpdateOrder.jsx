import { useFetcher } from "react-router-dom";
import Button from "../../ui/Button";
import { updateOrder } from "../services/apiRestaurant";

// eslint-disable-next-line react/prop-types, no-unused-vars
function UpdateOrder({ order }) {
  const fethcer = useFetcher();
  return (
    <fethcer.Form method="PATCH" className="text-right">
      <Button type="primary">Piority Order</Button>
    </fethcer.Form>
  );
}

// eslint-disable-next-line no-unused-vars
export async function action({ request, params }) {
  const data = { priority: true };
  await updateOrder(params.orderId, data);
  return null;
}

export default UpdateOrder;
