import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Navbar from "./page/Navbar/Navbar";
import Home from "./page/Home/Home";
import { Route, Routes } from "react-router-dom";
import Portfolio from "./page/Portfolio/Portfolio";
import Activity from "./page/Activity/Activity";
import Wallet from "./page/Wallet/Wallet";
import Withdrawl from "./page/Withdrawl/Withdrawl";
import PaymentDetails from "./page/Payment Details/PaymentDetails";
import StockDetails from "./page/Stock Details/StockDetails";
import WatchList from "./page/WatchList/WatchList";
import Profile from "./page/Profile/Profile";
import SearchCoin from "./page/Search/SearchCoin";
import NotFound from "./page/Not Found/NotFound";
import Auth from "./page/Aauth/Auth";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "./state/Authh/Action";
import { store } from "./state/Store";
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  const dispatch = useDispatch();

  const { auth } = useSelector((store) => store);

  console.log(" Auth -----> ", auth);

  // useEffect(() => {
  //   console.log(dispatch(getUser(auth.jwt || localStorage.getItem("jwt"))))
  // },[])

  useEffect(() => {
    const token = localStorage.getItem("jwt");
    if (token && !auth.user) {
      dispatch(getUser(token));
    }
  }, []);

  return (
    <>
    <Toaster
        position="top-center"
        richColors
        closeButton
        duration={3000}
      />
      {auth.user ? (
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/activity" element={<Activity />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/withdrawl" element={<Withdrawl />} />
            <Route path="/payment-details" element={<PaymentDetails />} />
            <Route path="/market/:id" element={<StockDetails />} />
            <Route path="/watchlist" element={<WatchList />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/search" element={<SearchCoin />} />
            <Route path="/*" element={<NotFound />} />
          </Routes>
        </div>
      ) : (
        <Auth />
      )}
    </>
  );
}
