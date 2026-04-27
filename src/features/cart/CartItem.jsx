import { formatCurrency } from "../../utils/helpers";
import DeleteItem from "./DeleteItem";
import UpdateItemQuantity from "./UpdateItemQuantity";
import { useSelector } from "react-redux";
import { getQuantityCartById } from "../cart/cartSlice";
// eslint-disable-next-line react/prop-types
function CartItem({ item }) {
  // eslint-disable-next-line react/prop-types, no-unused-vars
  const { pizzaId, name, quantity, totalPrice } = item;
  const getQuantityCart = useSelector(getQuantityCartById(pizzaId));
  return (
    <li className="py-3 sm:flex sm:items-center sm:justify-between">
      <p className="sm:mb- mb-0">
        {quantity}&times; {name}
      </p>
      <div
        className="flex items-center justify-between
      sm:gap-6"
      >
        <p className="text-sm font-bold">{formatCurrency(totalPrice)}</p>

        <UpdateItemQuantity
          pizzaId={pizzaId}
          getQuantityCart={getQuantityCart}
        />
        <DeleteItem pizzaId={pizzaId} />
      </div>
    </li>
  );
}

export default CartItem;
