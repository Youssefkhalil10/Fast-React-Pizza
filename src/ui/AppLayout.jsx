import { lazy, Suspense } from "react";
import Header from "./Header";
import { Outlet, useNavigation } from "react-router-dom";
import Loader from "./Loader";
const CardOverview = lazy(() => import("../features/cart/CartOverview"));
function AppLayout() {
  const navigate = useNavigation();
  const isLoading = navigate.state === "loading";
  return (
    <div className="grid h-screen grid-rows-[auto_1fr_auto] ">
      {isLoading && <Loader />}
      <Header />

      <div className="sm:overflow-scroll">
        <main className=" mx-auto max-w-3xl">
          <Suspense fallback={<p style={{ color: "red" }}>Loading</p>}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      <CardOverview />
    </div>
  );
}

export default AppLayout;
