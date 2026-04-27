import LinkButton from "../../ui/LinkButton";
import Button from "../../ui/Button";
import CartItem from "./CartItem";
import EmptyCart from "./EmptyCart";
import { useDispatch, useSelector } from "react-redux";
import { clearItem, getCart } from "./cartSlice";

function Cart() {
  // eslint-disable-next-line no-unused-vars
  const cart = useSelector(getCart);
  const dispatch = useDispatch();

  const user = useSelector((state) => state.user.userName);

  if (!cart.length) return <EmptyCart />;
  return (
    <div className="mt-4">
      <LinkButton
        to="/menu"
        className="text-sm text-blue-500 hover:text-blue-600 hover:underline"
      >
        &larr; Back to menu
      </LinkButton>

      <h2 className="mt-5 text-xl font-semibold">Your cart,{user}</h2>

      <ul className="mt-3 divide-y divide-stone-200 border-b">
        {cart.map((item) => (
          <CartItem item={item} key={item.pizzaId} />
        ))}
      </ul>

      <div className="mt-6 space-x-2">
        <Button type={"primary"} to="/order/new">
          Order pizzas
        </Button>

        <Button type={"secondary"} onClick={() => dispatch(clearItem())}>
          Clear cart
        </Button>
      </div>
    </div>
  );
}

export default Cart;
