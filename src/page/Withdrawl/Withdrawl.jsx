// import React, { useEffect } from "react";
// import {
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { BookmarkFilledIcon } from "@radix-ui/react-icons";
// import { Button } from "@/components/ui/button";
// import { useDispatch, useSelector } from "react-redux";
// import { getWithdrawlHistory } from "@/state/withdrawl/WithdrawlReducer";

// const Withdrawl = () => {
//   const wallet = useSelector((state) => state.wallet);
//   const withdrawl = useSelector((store) => store.withdrawl);
//   const dispatch = useDispatch();

//   useEffect(()=>{
//     dispatch(getWithdrawlHistory({jwt: localStorage.getItem('jwt')}))
//   },[])

//   return (
//     <div className="p-5 lg:p-12">
//       <h1 className="text-3xl font-bold pb-5">Withdrawl</h1>
//       <Table className="border">
//         <TableHeader>
//           <TableRow>
//             <TableHead>Date</TableHead>
//             <TableHead>Method</TableHead>
//             <TableHead>Amount</TableHead>
//             <TableHead className="text-right">Status</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {withdrawl.history.map((item, index) => (
//             <TableRow key={index}>
//               <TableCell>{item.date.toString()}</TableCell>

//               <TableCell>BANK</TableCell>
//               <TableCell>{item.amount}</TableCell>
//               <TableCell className="text-right">
//                 <Button>{item.withdrawlStatus}</Button>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   );
// };

// export default Withdrawl;








import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { getWithdrawlHistory } from "@/state/withdrawl/WithdrawlReducer";

const Withdrawl = () => {
  const withdrawl = useSelector((store) => store.withdrawl);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getWithdrawlHistory({ jwt: localStorage.getItem("jwt") }));
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-12">
      <h1 className="text-2xl sm:text-3xl font-bold pb-4 sm:pb-5">Withdrawl</h1>

      <Table className="border rounded-lg">
        <TableHeader>
          <TableRow>
            <TableHead className="">DATE</TableHead>
            <TableHead className="hidden sm:table-cell">METHOD</TableHead>
            <TableHead>AMOUNT</TableHead>
            <TableHead className="text-right">STATUS</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {withdrawl.history.map((item, index) => (
            <TableRow key={index} className="h-14 sm:h-12">
              <TableCell className="">
                {new Date(item.date).toLocaleDateString()}
              </TableCell>

              <TableCell className="hidden sm:table-cell">BANK</TableCell>

              <TableCell>${item.amount}</TableCell>

              <TableCell className="text-right">
                <Button size="sm" variant="outline">
                  {item.withdrawlStatus}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Withdrawl;
