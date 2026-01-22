// import { Button } from "@/components/ui/button";
// import { DialogClose } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { getPaymentDetails, withdrawlRequest } from "@/state/withdrawl/WithdrawlReducer";
// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";

// const WithdrawlForm = () => {
//   const wallet = useSelector((state) => state.wallet);
//   const withdrawl = useSelector(store => store.withdrawl)
//   const dispatch = useDispatch();

//   const [amount, setAmount] = React.useState("");

//   const maskAccountNumber = (acc) => {
//     if (!acc) return "";
//     return "************" + acc.slice(-4);
//   };

//   const handleChange = (e) => {
//     setAmount(e.target.value);
//   };

//   const handleSubmit = () => {
//   dispatch(withdrawlRequest({
//     amount: Number(amount),
//     jwt: localStorage.getItem("jwt")
//   }))
// }

// useEffect(() => {
//     dispatch(getPaymentDetails({
//       jwt: localStorage.getItem("jwt")
//     }))
//   },[])

//   return (
//     <div className="pt-10 space-y-5">
//       <div
//         className="flex justify-between items-center rounded-md bg-slate-900
//        text-xl font-bold px-5 py-4"
//       >
//         <p>Available Balance</p>
//         <p>${wallet.userWallet?.balance || 0}</p>
//       </div>

//       <div className="flex flex-col items-center">
//         <h1>Enter Withdrawl Amount</h1>

//         <div className="flex items-center justify-center">
//           <Input
//             onChange={handleChange}
//             value={amount}
//             className="withdrawlInput py-7 border-none outline-none focus:outline-none px-0 text-2xl text-center"
//             placeholder="$9999"
//             type="number"
//           />
//         </div>
//       </div>

//       <div className="">
//         <p className="pb-2">Transfer To</p>

//         <div className="flex items-center gap-2 border px-5 py-2 rounded-md">
//           <img
//             className="h-8 w-8"
//             src="https://media.istockphoto.com/id/1006903176/photo/bank-building-facade.jpg?s=1024x1024&w=is&k=20&c=8uACieRvg1NhMHyM91zHAqAiUydS1Y5BpnMjTTgMIh8="
//           />
//           <div>
//             <p className="text-xl font-bold">
//               {withdrawl.paymentDetails?.bankName}
              
//             </p>
//             <p className="text-xs">
//               {maskAccountNumber(withdrawl.paymentDetails?.accountNumber)}
//             </p>
//           </div>
//         </div>
//       </div>

//       <DialogClose className="w-full">
//         <Button
//           onClick={handleSubmit}
//           className="w-full py-7 border cursor-pointer hover:bg-gray-800 hover:text-white text-lg"
//         >
//           Withdrawl
//         </Button>
//       </DialogClose>
//     </div>
//   );
// };

// export default WithdrawlForm;






import { Button } from "@/components/ui/button";
import { DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { getPaymentDetails, withdrawlRequest } from "@/state/withdrawl/WithdrawlReducer";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const WithdrawlForm = () => {
  const wallet = useSelector((state) => state.wallet);
  const withdrawl = useSelector((store) => store.withdrawl);
  const dispatch = useDispatch();
  const [amount, setAmount] = React.useState("");

  const maskAccountNumber = (acc) =>
    acc ? "************" + acc.slice(-4) : "";

  const handleSubmit = () => {
    dispatch(
      withdrawlRequest({
        amount: Number(amount),
        jwt: localStorage.getItem("jwt"),
      })
    );
  };

  useEffect(() => {
    dispatch(getPaymentDetails({ jwt: localStorage.getItem("jwt") }));
  }, []);

  return (
    <div className="space-y-4 sm:space-y-5 sm:space-x-0 sm:w-full">
      {/* Balance */}
      <div className="flex justify-between items-center rounded-lg bg-slate-900 px-4 py-3 sm:px-5 sm:py-4">
        <span className="text-sm sm:text-base">Available Balance</span>
        <span className="font-bold text-base sm:text-lg">
          ${wallet.userWallet?.balance || 0}
        </span>
      </div>

      {/* Amount */}
      <div className="text-center">
        <p className="text-sm sm:text-base mb-1">Enter Withdrawal Amount</p>
        <Input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          type="number"
          placeholder="$1000"
          className="py-5 sm:py-7 text-2xl text-center border-none focus:ring-0"
        />
      </div>

      {/* Bank */}
      <div>
        <p className="text-sm sm:text-base pb-2">Transfer To</p>
        <div className="flex items-center gap-3 border rounded-lg px-4 py-2">
          <img
            className="h-9 w-9"
            src="https://media.istockphoto.com/id/1006903176/photo/bank-building-facade.jpg?s=1024x1024&w=is&k=20&c=8uACieRvg1NhMHyM91zHAqAiUydS1Y5BpnMjTTgMIh8="
          />
          <div className="leading-tight">
            <p className="font-semibold text-sm sm:text-base">
              {withdrawl.paymentDetails?.bankName}
            </p>
            <p className="text-xs text-gray-400">
              {maskAccountNumber(withdrawl.paymentDetails?.accountNumber)}
            </p>
          </div>
        </div>
      </div>

      {/* Button */}
      <DialogClose asChild>
        <Button
          onClick={handleSubmit}
          className="w-full py-5 sm:py-7 text-base sm:text-lg"
        >
          Withdraw
        </Button>
      </DialogClose>
    </div>
  );
};

export default WithdrawlForm;
