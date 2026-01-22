import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { paymentHandler } from "@/state/wallet/WalletReducer";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const TopUpForm = () => {
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("REZORPAY");
  const dispatch = useDispatch();
  const{loading} = useSelector(state => state.wallet);

  const handleSubmit = async () => {
    const res = await dispatch(
      paymentHandler({
        jwt: localStorage.getItem("jwt"),
        paymentMethod,
        amount,
      })
    );
    if (res.payload?.payment_url) window.location.href = res.payload.payment_url;
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col min-h-[300px] justify-between">
      {/* TOP */}
      <div className="space-y-4">
        <div>
          <p className="text-sm pb-1">Enter Amount</p>
          <Input
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="$1000"
            className="py-6 text-2xl text-center"
          />
        </div>

        <div>
          <p className="text-sm pb-1">Select Payment Method</p>

          <RadioGroup
            value={paymentMethod}
            onValueChange={setPaymentMethod}
            className="grid grid-cols-2 gap-3"
          >
            <Label
              htmlFor="r1"
              className={`border rounded-lg h-20 flex items-center justify-center cursor-pointer ${
                paymentMethod === "REZORPAY" && "ring-2 ring-primary"
              }`}
            >
              <RadioGroupItem id="r1" value="REZORPAY" className="sr-only" />
              <img
                src="https://imgs.search.brave.com/99cv80pOormmvxQNTBO1Z8U5NflWJmVNqeSPIlASnAw/rs:fit:0:180:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuaW5kaWFuZXhw/cmVzcy5jb20vMjAy/My8wOS9yYXpvcnBh/eS5qcGc_dz0yNzA"
                className="h-8"
              />
            </Label>

            <Label
              htmlFor="r2"
              className={`border rounded-lg h-20 flex items-center justify-center cursor-pointer ${
                paymentMethod === "STRIPE" && "ring-2 ring-primary"
              }`}
            >
              <RadioGroupItem id="r2" value="STRIPE" className="sr-only" />
              <img
                src="https://cdn.iconscout.com/icon/free/png-512/free-payment-icon-svg-download-png-51317.png?f=webp&w=512"
                className="h-8"
              />
            </Label>
          </RadioGroup>
        </div>
      </div>

      {/* FIXED BOTTOM BUTTON */}
      <Button
      disabled={loading}
        onClick={handleSubmit}
        className="text-lg w-full cursor-pointer bg-amber-800"
      >
        Submit
      </Button>
    </div>
  );
};

export default TopUpForm;
