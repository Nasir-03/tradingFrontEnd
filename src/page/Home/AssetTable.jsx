import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";
import { ScrollArea } from "@/components/ui/scroll-area";

const AssetTable = ({ coin, category }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full overflow-x-auto">
      <ScrollArea className={`${category === "all" ? "h-[73vh]" : "h-[82vh]"}`}>
        <Table className="">
          <TableHeader>
            <TableRow>
              <TableHead className="text-center">Coin</TableHead>

              {/* Hide only on mobile */}
              <TableHead className="hidden sm:table-cell">Symbol</TableHead>
              <TableHead className="hidden sm:table-cell">Volume</TableHead>

              <TableHead>Market Cap</TableHead>
              <TableHead>24H</TableHead>
              <TableHead>Price</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {coin?.map((item) => (
              <TableRow
                key={item.id}
                onClick={() => navigate(`/market/${item.id}`)}
                className="cursor-pointer hover:bg-muted transition"
              >


                <TableCell className="flex flex-col xs:flex-row items-center gap-2 min-w-[100px]">
  <Avatar className="h-6 w-6 sm:h-8 sm:w-8 shrink-0">
    <AvatarImage src={item.image} />
  </Avatar>
  <span className="truncate w-[70px] xs:w-[90px] sm:w-auto">
    {item.id}
  </span>
</TableCell>


                {/* Symbol */}
                <TableCell className="hidden sm:table-cell uppercase">
                  {item.symbol}
                </TableCell>

                {/* Volume */}
                <TableCell className="hidden sm:table-cell">
                  ${formatNumber(item.totalVolume)}
                </TableCell>

                {/* Market Cap */}
                <TableCell>${formatNumber(item.marketCap)}</TableCell>

                {/* 24H */}
                <TableCell
                  className={
                    item.priceChange24h >= 0
                      ? "text-green-500"
                      : "text-red-500"
                  }
                >
                  {item.priceChange24h?.toFixed(2)}%
                </TableCell>

                {/* Price */}
                <TableCell className="font-semibold">
                  ${item.currentPrice?.toFixed(3)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ScrollArea>
    </div>
  );
};

const formatNumber = (num) => {
  if (!num) return "--";
  if (num >= 1e12) return (num / 1e12).toFixed(2) + "T";
  if (num >= 1e9) return (num / 1e9).toFixed(2) + "B";
  if (num >= 1e6) return (num / 1e6).toFixed(2) + "M";
  if (num >= 1e3) return (num / 1e3).toFixed(2) + "K";
  return num;
};

export default AssetTable;
