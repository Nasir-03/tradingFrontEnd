import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { transferMoney } from "@/state/wallet/WalletReducer";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

const TransferForm = () => {
  const [formData, setFormData] = React.useState({
    amount: "",
    WalletId: "",
    purpose: "",
  });

  const wallet = useSelector((state) => state.wallet);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log("Form Data:", formData);
    dispatch(transferMoney({
      jwt: localStorage.getItem('jwt'),
      walletId: formData.WalletId,
      amount: formData.amount
    }))
  }

  return (
    <div className="pt-10 space-y-5">
      <div>
        <h1 className="pb-1">Enter Amount</h1>
        <Input
          type="number"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          className="py-7"
          placeholder="$999"
        />
      </div>

      <div>
        <h1 className="pb-1">Wallet Id</h1>
        <Input
          name="WalletId"
          value={formData.WalletId}
          onChange={handleChange}
          className="py-7"
          placeholder="AFDEp987yHDF874"
        />
      </div>

      <div>
        <h1 className="pb-1">Purpose</h1>
        <Input
          name="purpose"
          value={formData.purpose}
          onChange={handleChange}
          className="py-7"
          placeholder="Like send friends"
        />
      </div>

      <DialogClose className="w-full">
        <Button
        onClick={handleSubmit}
        className="w-full py-7 border cursor-pointer hover:bg-gray-800 hover:text-white text-lg">
          Submit
        </Button>
      </DialogClose>
    </div>
  );
};

export default TransferForm;
