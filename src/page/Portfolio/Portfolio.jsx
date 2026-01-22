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
// import { useDispatch, useSelector } from "react-redux";
// import { getAssetByUser } from "@/state/Asset/AssetReducer";
// import { store } from "@/state/Store";

// const Portfolio = () => {
//   const dispatch = useDispatch();

//   const asset = useSelector((store) => store.asset);

//   useEffect(() => {
//     dispatch(getAssetByUser({ jwt: localStorage.getItem("jwt") }));
//   }, []);

//   return (
//     <div className="p-5 lg:p-12">
//       <h1 className="text-3xl font-bold pb-5">Portfolio</h1>
//       <Table>
//         <TableHeader>
//           <TableRow>
//             <TableHead>Asset</TableHead>
//             <TableHead>Price</TableHead>
//             <TableHead>Unit</TableHead>
//             <TableHead className="hidden sm:block">Change</TableHead>
//             <TableHead 
//             className="hidden sm:block"
//             >Change%</TableHead>
//             <TableHead className="text-right">Value</TableHead>
//           </TableRow>
//         </TableHeader>
//         <TableBody>
//           {asset.userAsset.map((item, index) => (
//             <TableRow key={index}>
//               <TableCell className="font-medium flex items-center gap-2">
//                 <span>{item.coin.name}</span>
//               </TableCell>

//               <TableCell>{item.buyPrice.toFixed(4)}</TableCell>
//               <TableCell>{item.quantity.toFixed(4)}</TableCell>
//               <TableCell
//                 className={`hidden sm:block ${
//                   item.priceChange24h >= 0 ? "text-green-500" : "text-red-500"
//                 }`}
//               >
//                 {item.coin.priceChange24h.toFixed(5)}
//               </TableCell>
//               <TableCell
//                 className={`hidden sm:block ${
//                   item.priceChange24h >= 0 ? "text-green-500" : "text-red-500"
//                 }`}
//               >
//                 -{item.coin.priceChangePercentage24h.toFixed(5)}%
//               </TableCell>
//               <TableCell className="text-right">
//                 ${item.coin.totalVolume}
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//     </div>
//   );
// };

// export default Portfolio;




import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDispatch, useSelector } from "react-redux";
import { getAssetByUser } from "@/state/Asset/AssetReducer";

const Portfolio = () => {
  const dispatch = useDispatch();
  const { userAsset = [] } = useSelector((state) => state.asset);

  useEffect(() => {
    dispatch(getAssetByUser({ jwt: localStorage.getItem("jwt") }));
  }, [dispatch]);

  return (
    <div className="p-4 lg:p-12 overflow-x-auto">
      <h1 className="text-3xl font-bold pb-5">Portfolio</h1>

      <Table className="">
        <TableHeader>
          <TableRow>
            <TableHead>Asset</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Unit</TableHead>
            <TableHead className="hidden sm:table-cell">Change</TableHead>
            <TableHead className="hidden sm:table-cell">Change%</TableHead>
            <TableHead className="text-center">Value</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {userAsset.map((item, index) => {
            const change = item.coin.priceChange24h;
            const changePct = item.coin.priceChangePercentage24h;
            const value = item.quantity * item.coin.currentPrice;

            return (
              <TableRow key={index}>
                <TableCell className="font-medium">
                  {item.coin.name}
                </TableCell>

                <TableCell>${item.coin.currentPrice.toFixed(4)}</TableCell>
                <TableCell>{item.quantity.toFixed(4)}</TableCell>

                <TableCell
                  className={`hidden sm:table-cell ${
                    change >= 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {change.toFixed(4)}
                </TableCell>

                <TableCell
                  className={`hidden sm:table-cell ${
                    change >= 0 ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {changePct.toFixed(2)}%
                </TableCell>

                <TableCell className="text-center font-semibold">
                  ${value.toFixed(2)}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default Portfolio;
