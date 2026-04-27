import { useDispatch } from "react-redux";
import Button from "../../ui/Button";
import { decreaseQuantityItem, increaseQuantityItem } from "./cartSlice";
// eslint-disable-next-line react/prop-types
function UpdateItemQuantity({ pizzaId, getQuantityCart }) {
  const dispatch = useDispatch();
  return (
    <div className="flex items-center gap-1 md:gap-3">
      <Button
        type="rounded"
        onClick={() => dispatch(decreaseQuantityItem(pizzaId))}
      >
        -
      </Button>
      <span className="text-xs font-semibold">{getQuantityCart}</span>
      <Button
        type="rounded"
        onClick={() => dispatch(increaseQuantityItem(pizzaId))}
      >
        +
      </Button>
    </div>
  );
}

export default UpdateItemQuantity;
