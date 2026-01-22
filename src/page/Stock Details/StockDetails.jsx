// import { Avatar, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import {
//   BookmarkFilledIcon,
//   BookmarkIcon,
//   DotIcon,
// } from "@radix-ui/react-icons";
// import React, { useEffect } from "react";

// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"
// import TradingForm from "./TradingForm";
// import StockChart from "../Home/StockChart";
// import { useDispatch, useSelector } from "react-redux";
// import { useParams } from "react-router-dom";
// import { fetchCoinById } from "@/state/coin/Action";
// import { store } from "@/state/Store";
// import { addItemToWatchlist } from "@/state/watchlist/WatchlistReducer";

// const StockDetails = () => {

//   const dispatch = useDispatch()

//   const coin = useSelector(state => state.coin);

//   const {id} = useParams()

//   useEffect(() => {
//   if (id) {
//     dispatch(fetchCoinById({ id }));
//   }
// }, [id]);

// const handleAddToWatchlist = ()=> {
//   dispatch(addItemToWatchlist({coinId: coin.coinDetails?.id, jwt: localStorage.getItem("jwt")}))
// }

//   return (
//     <div className="p-5 mt-5">
//       <div className="flex justify-between">
//         <div className="flex gap-5 items-center">
//           <div>
//             <Avatar>
//               <AvatarImage src={coin?.coinDetails?.image} />
//             </Avatar>
//           </div>

//           <div className="">
//             <div className="flex items-center gap-2">
//               <p>{coin?.coinDetails?.id}</p>
//               <DotIcon className="text-gray-400" />
//               <p className="text-xl font-bold">${coin?.coinDetails?.currentPrice}</p>
//               <p className="text-red-600">
//                 <span>-{coin?.coinDetails?.priceChange24h}</span>
//                 <span>(-{coin?.coinDetails?.priceChangePercentage24h}%)</span>
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="flex items-center gap-2">
//           <Button onClick={handleAddToWatchlist} size="icon" className="bg-white text-black">
//             {true ? (
//               <BookmarkFilledIcon className="h-8 w-8" />
//             ) : (
//               <BookmarkIcon className="h-8 w-8" />
//             )}
//           </Button>

//           <Dialog>
//             <DialogTrigger>
//               <Button size="lg" className="bg-white text-black">Tread</Button>
//             </DialogTrigger>
//             <DialogContent className="bg-slate-900">
//               <DialogHeader>
//                 <DialogTitle>How much you want to spend ?</DialogTitle>
//               </DialogHeader>

//               <TradingForm />
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>

//       <div className="mt-14">
//         <StockChart coinId={id}/>
//       </div>
//     </div>
//   );
// };

// export default StockDetails;







import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  BookmarkFilledIcon,
  BookmarkIcon,
  DotIcon,
} from "@radix-ui/react-icons";
import React, { useEffect } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import TradingForm from "./TradingForm";
import StockChart from "../Home/StockChart";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchCoinById } from "@/state/coin/Action";
import { addItemToWatchlist } from "@/state/watchlist/WatchlistReducer";

const StockDetails = () => {
  const dispatch = useDispatch();
  const coin = useSelector((state) => state.coin);
  const { id } = useParams();

  useEffect(() => {
    if (id) dispatch(fetchCoinById({ id }));
  }, [id]);

  const handleAddToWatchlist = () => {
    dispatch(
      addItemToWatchlist({
        coinId: coin.coinDetails?.id,
        jwt: localStorage.getItem("jwt"),
      })
    );
  };

  return (
    <div className="p-4 md:p-6 lg:p-10 mt-5">
      {/* HEADER */}
      <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
        
        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">
          <Avatar className="h-10 w-10 md:h-12 md:w-12">
            <AvatarImage src={coin?.coinDetails?.image} />
          </Avatar>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm md:text-base text-gray-400">
                {coin?.coinDetails?.id}
              </p>

              <DotIcon className="hidden sm:block text-gray-400" />

              <p className="text-lg md:text-xl font-bold">
                ${coin?.coinDetails?.currentPrice}
              </p>

              <p className="text-sm md:text-base text-red-600">
                <span>-{coin?.coinDetails?.priceChange24h}</span>
                <span className="ml-1">
                  (-{coin?.coinDetails?.priceChangePercentage24h}%)
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex gap-3 w-full md:w-auto">
          <Button
            onClick={handleAddToWatchlist}
            size="icon"
            className="bg-white text-black w-10 h-10 cursor-pointer"
          >
            {true ? (
              <BookmarkFilledIcon className="h-6 w-6" />
            ) : (
              <BookmarkIcon className="h-6 w-6" />
            )}
          </Button>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="flex-1 md:flex-none bg-white text-black cursor-pointer">
                Trade
              </Button>
            </DialogTrigger>

            <DialogContent className="bg-slate-900 w-[95%] sm:w-[420px] rounded-lg">
              <DialogHeader>
                <DialogTitle>
                  How much you want to spend?
                </DialogTitle>
              </DialogHeader>

              <TradingForm />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* CHART */}
      <div className="mt-10 md:mt-14">
        <StockChart coinId={id} />
      </div>
    </div>
  );
};

export default StockDetails;
