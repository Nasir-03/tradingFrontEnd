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
// import { addItemToWatchlist, getUserWatchlist } from '@/state/watchlist/WatchlistReducer'
// import { store } from '@/state/Store'

// const WatchList = () => {

//   const dispatch = useDispatch()

//   const watchlist = useSelector(store => store.watchlist)

//   const handleRemoveWatchlist = (id) => {
//     dispatch(addItemToWatchlist({coinId: id,jwt: localStorage.getItem('jwt')}))
//     console.log("id is ",id)
//   }

//   useEffect(() => {
//     dispatch(getUserWatchlist(localStorage.getItem("jwt")))
//   },[])

//   return (
//      <div className='p-5 lg:p-12'>
//         <h1 className='text-3xl font-bold pb-5'>Watchlist</h1>
//            <Table className='border'>
//   <TableHeader>
//     <TableRow>
//       <TableHead>COIN</TableHead>
//       <TableHead>SYMBOL</TableHead>
//       <TableHead>VOLUME</TableHead>
//       <TableHead className='hidden md:table-cell'>MARKET CAP</TableHead>
//       <TableHead className='hidden lg:table-cell'>24H</TableHead>
//       <TableHead>PRICE</TableHead>
//       <TableHead className="text-right">REMOVE</TableHead>
//     </TableRow>
//   </TableHeader>
//        <TableBody>
//   {watchlist.userWatchlist.map((item, index) => (
//     <TableRow key={index}>
//       <TableCell className="font-medium flex items-center gap-2">
//         <Avatar>
//           <AvatarImage src="https://cdn.pixabay.com/photo/2021/09/16/21/15/bitcoin-6631099_1280.jpg" />
//         </Avatar>
//         <span>{item.coins?.name}</span>
//       </TableCell>

//       <TableCell>{item.name}</TableCell>
//       <TableCell>{item?.totalVolume}</TableCell>
//       <TableCell className='hidden md:table-cell'>{item?.marketCap}</TableCell>
//       <TableCell
//        className={`hidden lg:table-cell ${item?.priceChangePercentage24h >= 0 ? "text-green-500" : "text-red-500"}`}
//       >{item?.priceChangePercentage24h}%</TableCell>
//       <TableCell>{item?.currentPrice.toFixed(5)}</TableCell>
//       <TableCell className="text-right hidden sm:table-cell">
//         <Button onClick={()=>handleRemoveWatchlist(item.id)} size='icon' className='h-10 w-10'>
//         <BookmarkFilledIcon className='w-6 h-6'/>
//         </Button>
//       </TableCell>
//     </TableRow>
//   ))}
// </TableBody>

// </Table>
//     </div>
//   )
// }

// export default WatchList

import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { BookmarkFilledIcon } from "@radix-ui/react-icons";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import {
  addItemToWatchlist,
  getUserWatchlist,
} from "@/state/watchlist/WatchlistReducer";

const WatchList = () => {
  const dispatch = useDispatch();
  const watchlist = useSelector((store) => store.watchlist);

  const handleRemoveWatchlist = (id) => {
    dispatch(
      addItemToWatchlist({ coinId: id, jwt: localStorage.getItem("jwt") }),
    );
  };

  useEffect(() => {
    dispatch(getUserWatchlist(localStorage.getItem("jwt")));
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-12">
      <h1 className="text-2xl sm:text-3xl font-bold pb-4 sm:pb-5">Watchlist</h1>

      <Table className="border rounded-lg">
        <TableHeader>
          <TableRow>
            <TableHead>COIN</TableHead>
            <TableHead className="hidden sm:table-cell">SYMBOL</TableHead>
            <TableHead className="hidden sm:table-cell">VOLUME</TableHead>
            <TableHead className="hidden md:table-cell">MARKET CAP</TableHead>
            <TableHead className="hidden md:table-cell">24H</TableHead>
            <TableHead>PRICE</TableHead>
            <TableHead className="text-right">REMOVE</TableHead>
          </TableRow>
        </TableHeader>

        {/* <TableBody>
          {watchlist.userWatchlist.map((item, index) => (
            <TableRow key={index} className="h-14 sm:h-12">
              <TableCell className="font-medium flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="https://cdn.pixabay.com/photo/2021/09/16/21/15/bitcoin-6631099_1280.jpg" />
                </Avatar>
                <span className="truncate max-w-[120px] sm:max-w-none">
                  {item.coins?.name}
                </span>
              </TableCell>

              <TableCell className="hidden sm:table-cell">{item.name}</TableCell>
              <TableCell className="hidden sm:table-cell">
                {item?.totalVolume}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                {item?.marketCap}
              </TableCell>

              <TableCell
                className={`hidden md:table-cell ${
                  item?.priceChangePercentage24h >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >
                {item?.priceChangePercentage24h}%
              </TableCell>

              <TableCell>{item?.currentPrice.toFixed(5)}</TableCell>

              <TableCell className="text-right">
                <Button
                  onClick={() => handleRemoveWatchlist(item.id)}
                  size="icon"
                  className="h-9 w-9"
                >
                  <BookmarkFilledIcon className="w-5 h-5" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody> */}

        <TableBody>
          {watchlist.userWatchlist.map((item, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={item.image} />
                </Avatar>
                <span>{item.name}</span> {/* ✅ */}
              </TableCell>

              <TableCell>{item.symbol}</TableCell>
              <TableCell>{item.totalVolume}</TableCell>
              <TableCell>{item.marketCap}</TableCell>

              <TableCell
                className={
                  item.priceChangePercentage24h >= 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                {item.priceChangePercentage24h}%
              </TableCell>

              <TableCell>{item.currentPrice?.toFixed(5)}</TableCell>

              <TableCell className="text-right">
                <Button onClick={() => handleRemoveWatchlist(item.id)}>
                  <BookmarkFilledIcon />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default WatchList;
