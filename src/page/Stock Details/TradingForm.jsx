import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getAssetByUserIdAndCoinId } from "@/state/Asset/AssetReducer";
import { payOrder } from "@/state/order/OrderReducer";
import { store } from "@/state/Store";
import { getUserWallet } from "@/state/wallet/WalletReducer";

import { DotIcon } from "@radix-ui/react-icons";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const TradingForm = () => {
  const [orderType, setOrderType] = useState("BUY");
  const [amount, setAmount] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const {loading} = useSelector(state => state.order);

  const coin = useSelector(state => state.coin);
  const wallet = useSelector(state => state.wallet);
  const price = coin?.coinDetails?.currentPrice;
  const asset = useSelector(state => state.asset)

const dispatch = useDispatch();
const jwt = localStorage.getItem('jwt')

useEffect(() => {
  if (jwt) dispatch(getUserWallet(jwt));
   dispatch(getAssetByUserIdAndCoinId({coinId: coin?.coinDetails?.id,
    jwt: localStorage.getItem("jwt")
  } ))
}, [jwt]);


const handleChange = (e) => {
  const amount = Number(e.target.value || 0);
  setAmount(amount);

  if (!price || amount <= 0) {
    setQuantity("0.00000000");
    return;
  }

  setQuantity(calculateBuyCost(amount, price));
};

const calculateBuyCost = (amount, price) => {
  console.log("inr price... ",price)
  return (Number(amount) / Number(price)).toFixed(4);
};

const handleBuyCrypto = ()=> {
    dispatch(payOrder({
      jwt: localStorage.getItem('jwt'),
      req: {
        coinId: coin.coinDetails?.id,
        quantity,
        orderType
      }
    }))
}

  return (
    <div className="space-y-10 p-5">
      <div className="">
        <div className="flex gap-4 items-center justify-between ">
          <Input
            className="py-7 focus:outline-none"
            placeholder="Enter amount..."
            onChange={handleChange}
            type="number"
            name="amount"
          />

          <div>
            <p
              className="border text-2xl flex justify-center items-center 
            w-36 h-14 rounded-md"
            >
              {quantity}
            </p>
          </div>
        </div>
        <div>
          {false && (
            <h1 className="text-red-500 text-center p-4">
              Insufficient ballance to buy{" "}
            </h1>
          )}
        </div>

        <div className="flex gap-5 items-center py-3">
          <div>
            <Avatar>
              <AvatarImage
                src={
                  "https://cdn.pixabay.com/photo/2017/01/25/12/31/bitcoin-2007769_1280.jpg"
                }
              />
            </Avatar>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <p>BTC</p>
              <DotIcon className="text-gray-400" />
              <p>Bit coin</p>
            </div>
            <div className="flex gap-5">
              <p className="text-bold">{price.toFixed(4)}</p>
              <p className="text-green-400">197534213307654132</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between py-5">
          <p>Order type</p>
          <p>Market order</p>
        </div>

        <div className="flex justify-between items-center text-white">
          <p>{orderType == "BUY" ? "Available case" : "Available Quantity"}</p>

          <p>{orderType == "BUY" ? wallet.userWallet?.balance : asset.userIdAndCoinId.quantity || 0}</p>
        </div>

        <div>
          <Button
          disabled={loading}
          onClick={handleBuyCrypto}
            className={`w-full mt-5 py-6 ${
              orderType == "SELL"
                ? "bg-red-600 text-white"
                : "bg-white text-black"
            }`
          }
          >
            {loading ? "Processing..." : orderType}
            {/* {orderType} */}
          </Button>

          <Button
            onClick={() => setOrderType(orderType == "BUY" ? "SELL" : "BUY")}
            className=" text-xl w-full mt-5"
          >
           {orderType == "BUY" ? "Or Sell" : "Or Buy"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TradingForm;
