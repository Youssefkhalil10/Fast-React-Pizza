import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import { loader as loaderMenu } from "./features/menu/Menu";
import { loader as loaderOrder } from "./features/order/Order";
import { action as actionCreateOrder } from "./features/order/CreateOrder";
import { action as UpdatedOrder } from "./features/order/UpdateOrder";
import Error from "./ui/Error";
const Home = lazy(() => import("./ui/Home"));
const Menu = lazy(() => import("./features/menu/Menu"));
const Cart = lazy(() => import("./features/cart/Cart"));
const Order = lazy(() => import("./features/order/Order"));
const CreateOrder = lazy(() => import("./features/order/CreateOrder"));
const CreateUser = lazy(() => import("./features/user/CreateUser"));
const router = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/menu",
        element: <Menu />,
        loader: loaderMenu,
        errorElement: <Error />,
      },
      { path: "/cart", element: <Cart /> },
      {
        path: "/order/new",
        element: <CreateOrder />,
        action: actionCreateOrder,
      },
      {
        path: "/order/:orderId",
        element: <Order />,
        loader: loaderOrder,
        errorElement: <Error />,
        action: UpdatedOrder,
      },
      { path: "/user", element: <CreateUser /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
