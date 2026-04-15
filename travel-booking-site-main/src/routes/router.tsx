import { RootLayout } from "@/components/layout/RootLayout";
import SignIn from "@/pages/auth/SignIn";
import SignUp from "@/pages/auth/SignUp";
import FlightSearchPage from "@/pages/flight/FlightSearchPage";
import VisaSearchPage from "@/pages/visa/VisaSearchPage";
import TourSearchPage from "@/pages/tour/TourSearchPage";
import Index from "@/pages/Index";
import { QueryClient } from "@tanstack/react-query";
import { createBrowserRouter } from "react-router-dom";
import NotFound from "@/pages/NotFound";


export const queryClient = new QueryClient();

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Index />,
      },
      {
        path: "signin",
        element: <SignIn />,
      },
      {
        path: "signup",
        element: <SignUp />,
      },
      {
        path: "flight",
        element: <FlightSearchPage />,
      },
      {
        path: "visa",
        element: <VisaSearchPage></VisaSearchPage>,
      },
      {
        path: "tour",
        element: <TourSearchPage />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);