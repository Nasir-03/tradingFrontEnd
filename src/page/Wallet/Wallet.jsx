import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  CopyIcon,
  ReloadIcon,
  ShuffleIcon,
  UpdateIcon,
  UploadIcon,
} from "@radix-ui/react-icons";
import { DollarSign, WalletIcon } from "lucide-react";
import React, { useEffect } from "react";
import TopUpForm from "./TopUpForm";
import TransferForm from "./TransferForm";
import WithdrawlForm from "./WithdrawlForm";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useDispatch, useSelector } from "react-redux";
import { depositMoney, getUserWallet } from "@/state/wallet/WalletReducer";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Wallet = () => {
  const wallet = useSelector((state) => state.wallet);
  const dispatch = useDispatch();

  const query = useQuery();
  const orderId = query.get("order_id");
  const paymentId = query.get("payment_id");
  const razorPayPaymentId = query.get("razorpay_payment_id");

  const navigate = useNavigate();

  useEffect(() => {
    handleFetchUserWalet();
  }, []);

  useEffect(() => {
    if (orderId && (razorPayPaymentId || paymentId)) {
      console.log("-----------", orderId, razorPayPaymentId);
      dispatch(
        depositMoney({
          jwt: localStorage.getItem("jwt"),
          orderId,
          paymentId: razorPayPaymentId || paymentId,
        })
      ).then((res) => {
        if (res.type === "wallet/deposit/fulfilled") {
          navigate("/wallet");
        }
      });
    }
  }, [orderId, paymentId, razorPayPaymentId]);

  const handleFetchUserWalet = () => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) dispatch(getUserWallet(jwt));
  };

  return (
    <div className="flex flex-col items-center w-full">
      <div className="pt-10 w-full lg:w-[60%] px-5">
        <Card>
          <CardHeader className="pb-9">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-5">
                <WalletIcon size={30} />
                <div>
                  <CardTitle className="text-2xl">My Wallet</CardTitle>
                  <div className="flex items-center gap-2">
                    {/* <div> */}
                    <p className="text-gray-400 text-sm">
                      #{wallet.userWallet.id}
                    </p>
                    <CopyIcon
                      size={12}
                      className="cursor-pointer hover:text-slate-300"
                    />
                  </div>
                </div>
              </div>
              <div>
                <ReloadIcon
                  onClick={handleFetchUserWalet}
                  className="h-6 w-6 cursor-pointer hover:text-gray-400"
                />
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="flex items-center">
              <DollarSign />
              <span className="text-2xl font-semibold">
                {wallet.userWallet.balance}
              </span>
            </div>

            {/* <div className="flex gap-7 mt-5"> */}
            <div className="grid grid-cols-3 gap-2 mt-5 sm:flex sm:gap-7">
              <Dialog className="">
                <DialogTrigger>
                  <div
                    className="h-24 w-24 hover:text-gray-400 cursor-pointer
                    flex flex-col items-center justify-center rounded-md shadow-slate-800 shadow-md"
                  >
                    <UploadIcon size={30} />
                    <span className="text-sm mt-2">Add Money</span>
                  </div>
                </DialogTrigger>
                {/* <DialogContent className="bg-slate-900 px-5">
                  <DialogHeader>
                    <DialogTitle>Top up your wallet</DialogTitle>
                  </DialogHeader>
                  <TopUpForm />
                </DialogContent> */}

                <DialogContent
                  className="bg-slate-900 w-[92vw] max-w-md px-4 sm:px-6 rounded-xl"
                >
                  <DialogHeader>
                    <DialogTitle>Top up your wallet</DialogTitle>
                  </DialogHeader>
                  <TopUpForm />
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger>
                  <div
                    className="h-24 w-24 hover:text-gray-400 cursor-pointer
                    flex flex-col items-center justify-center rounded-md shadow-slate-800 shadow-md"
                  >
                    <UploadIcon size={30} />
                    <span className="text-sm mt-2">Withdrawl</span>
                  </div>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 w-[92vw] max-w-md px-4 sm:px-6 rounded-xl">
                  <DialogHeader>
                    <DialogTitle>Request Withdrawl</DialogTitle>
                  </DialogHeader>
                  <WithdrawlForm />
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger>
                  <div
                    className="h-24 w-24 hover:text-gray-400 cursor-pointer
                    flex flex-col items-center justify-center rounded-md shadow-slate-800 shadow-md"
                  >
                    <ShuffleIcon size={30} />
                    <span className="text-sm mt-2">Transfer</span>
                  </div>
                </DialogTrigger>
                 <DialogContent className="bg-slate-900 w-[92vw] max-w-md px-4 sm:px-6 rounded-xl">
                  <DialogHeader>
                    <DialogTitle>Transfer to other wallet</DialogTitle>
                  </DialogHeader>
                  <TransferForm />
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        <div className="py-5 pt-10">
          <div className="flex gap-2 items-center pb-5">
            <h1 className="text-2xl font-semibold">History</h1>
            <UpdateIcon className="h-5 w-5 hover:text-gray-400" />
          </div>

          <div className="space-y-5 px-5">
            <div>
              {[1, 1, 1, 1, 1, 1].map((item, index) => (
                <Card
                  className="px-5 flex justify-between items-center p-2 my-3"
                  key={index}
                >
                  <div className="flex items-center gap-5">
                    <Avatar>
                      <AvatarFallback>
                        <ShuffleIcon className="" />
                      </AvatarFallback>
                    </Avatar>

                    <div className="space-y-1">
                      <h1>Buy Asset</h1>
                      <p className="text-sm text-gray-500">2025-04-01</p>
                    </div>
                  </div>

                  <div>
                    <p className={`text-green-400`}>99 USD</p>
                  </div>
                </Card>
              ))}
              {/* <Card className="px-5 flex justify-between items-center p-2">
                   <div className="flex items-center gap-5">
                       <Avatar>
                        <AvatarFallback>
                          <ShuffleIcon className=""/>
                        </AvatarFallback>
                       </Avatar>

                       <div className="space-y-1">
                          <h1>Buy Asset</h1>
                          <p className="text-sm text-gray-500">2025-04-01</p>
                       </div>
                   </div>

                   <div>
              <p className={`text-green-400`}>99 USD</p>
            </div>
                </Card> */}
            </div>
          </div>

          {/* <div>
              <p>99 USD</p>
            </div> */}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
