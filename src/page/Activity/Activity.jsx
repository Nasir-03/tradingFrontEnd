// import React, { useEffect } from 'react'
// import {
//   Table,
//   TableBody,
//   TableCaption,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table"
// import { Avatar, AvatarImage } from '@/components/ui/avatar'
// import { BookmarkFilledIcon } from '@radix-ui/react-icons'
// import { Button } from '@/components/ui/button'
// import { useDispatch, useSelector } from 'react-redux'
// import { getAllOrderFromUser } from '@/state/order/OrderReducer'
// import { store } from '@/state/Store'
// import { calculateProfit } from '../utilss/CalculateProfit'


// const Activity = () => {

//   const dispatch = useDispatch()

//   const order = useSelector(store => store.order)

//   useEffect(() => {
//        dispatch(getAllOrderFromUser({jwt: localStorage.getItem('jwt')}))
//   },[])

//   return (
//     <div className='p-5 lg:p-12'>
//         <h1 className='text-3xl font-bold pb-5'>Activity</h1>
//            <Table className='border'>
//   <TableHeader>
//     <TableRow>
//       <TableHead>Date & Time</TableHead>
//       <TableHead>Trending Pair</TableHead>
//       <TableHead>Buy Price</TableHead>
//       <TableHead>Sell Price</TableHead>
//       <TableHead>Order Type</TableHead>
//       <TableHead>Profit/Lose</TableHead>
//       <TableHead className="text-right">Value</TableHead>
//     </TableRow>
//   </TableHeader>
//        <TableBody>
//   {order.userOrder.map((items, index) => (
//     <TableRow key={index}>
//       <TableCell>{items.timeStamp}</TableCell>
//       <TableCell className="font-medium flex items-center gap-2">
//         <Avatar>
//           {/* <AvatarImage src="https://cdn.pixabay.com/photo/2021/09/16/21/15/bitcoin-6631099_1280.jpg" /> */}
//         </Avatar>
//         <span>{items?.item.coin.id}</span>
//       </TableCell>

//       {/* <TableCell>{items?.item.coin.id}</TableCell> */}
//       <TableCell>{items?.item.buyPrice?.toFixed(5)}</TableCell>
//       <TableCell>{items?.item.sellPrice?.toFixed(5)}</TableCell>
//       <TableCell>{items.orderType}</TableCell>
//       <TableCell>{calculateProfit(items)}</TableCell>
//       <TableCell className="text-right">
//         {items.price}
//       </TableCell>
//     </TableRow>
//   ))}
// </TableBody>

// </Table>
//     </div>
//   )
// }

// export default Activity








import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar } from "@/components/ui/avatar";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrderFromUser } from "@/state/order/OrderReducer";
import { calculateProfit } from "../utilss/CalculateProfit";

const Activity = () => {
  const dispatch = useDispatch();
  const order = useSelector((store) => store.order);

  useEffect(() => {
    dispatch(getAllOrderFromUser({ jwt: localStorage.getItem("jwt") }));
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-12">
      <h1 className="text-2xl sm:text-3xl font-bold pb-4 sm:pb-5">Activity</h1>

      <Table className="border rounded-lg">
        <TableHeader>
          <TableRow>
            <TableHead>PAIR</TableHead>
            <TableHead>BUY</TableHead>
            <TableHead className="hidden sm:table-cell">SELL</TableHead>
            <TableHead className="hidden sm:table-cell">TYPE</TableHead>
            <TableHead>PROFIT</TableHead>
            <TableHead className="hidden md:table-cell">DATE</TableHead>
            <TableHead className="hidden md:table-cell text-right">VALUE</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {order.userOrder.map((items, index) => (
            <TableRow key={index} className="h-14 sm:h-12">
              <TableCell className="flex items-center gap-2 font-medium">
                <Avatar className="h-8 w-8" />
                {items?.item.coin.id}
              </TableCell>

              <TableCell>{items?.item.buyPrice?.toFixed(5)}</TableCell>

              <TableCell className="hidden sm:table-cell">
                {items?.item.sellPrice?.toFixed(5)}
              </TableCell>

              <TableCell className="hidden sm:table-cell">
                {items.orderType}
              </TableCell>

              <TableCell
                className={
                  calculateProfit(items) >= 0 ? "text-green-500" : "text-red-500"
                }
              >
                {calculateProfit(items)}
              </TableCell>

              <TableCell className="hidden md:table-cell">
                {items.timeStamp}
              </TableCell>

              <TableCell className="hidden md:table-cell text-right">
                {items.price}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Activity;
