import { createRoot } from "react-dom/client";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";

import Globalize from "./config/GlobalProvider.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./page/layout/Layout.jsx";
import Home from "./page/home/Home.jsx";
import Hotel from "./page/hotel/Hotel.jsx";
import About from "./page/about/About.jsx";

import HotelRoomDetials from "./components/hotelRoomDetails/HotelRoomDetails.jsx";
import CartCard from "./components/cartCard/CartCard.jsx";
import Destination from "./page/destination/Destination.jsx";
import WishList from "./page/wishlist/Wishlist.jsx";
import Checkout from "./components/checkoutCom/CheckoutCom.jsx";
import DestinationDetails from "./components/destinationDetails/DestinationDetails.jsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/hotel",
        element: <Hotel />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/destination",
        element: <Destination />,
      },
      {
        path: "/hotelroomdetails/:id",
        element: <HotelRoomDetials />,
      },
      {
        path: "/cart",
        element: <CartCard />,
      },
      {
        path: "/wishlist",
        element: <WishList />,
      },
      {
        path: "/checkout",
        element: <Checkout />,
      }, 
      {
        path:"/destinationdetails/:id",
        element:<DestinationDetails/>
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <Globalize>
    <RouterProvider router={routes} />
  </Globalize>,
);
