import { Button } from "@/components/ui/button";
import React, { useEffect, useRef } from "react";
import AssetTable from "./AssetTable";
import StockChart from "./StockChart";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Cross1Icon, DotIcon } from "@radix-ui/react-icons";
import { MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDispatch, useSelector } from "react-redux";
import { getCoinList, getTop50CoinList } from "@/state/coin/Action";
import { store } from "@/state/Store";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { fr } from "zod/v4/locales";
import { askChatbotQuestion } from "@/state/Chatbot/ChatbotReducer";

const Home = () => {
  const [category, setCategory] = React.useState("all");
  const [inputHandleValue, setInputHandleValue] = React.useState("");
  const [isBotRelease, setIsBotRelease] = React.useState(false);
  const diaspatch = useDispatch();
  const chatbot = useSelector((store) => store.chatbot);
  const bottomRef = useRef(null);

  const [messages, setMessages] = React.useState([
    {
      // from: "bot",
      // text: "Hi, Narendra 👋 You can ask crypto related any question",
    },
  ]);

  const coinState = useSelector((store) => store.coin);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCoinList(2));
  }, []);

  useEffect(() => {
    dispatch(getTop50CoinList());
  }, [category]);

  const handleBotRelease = () => {
    setIsBotRelease(!isBotRelease);
  };

  const handleChange = (e) => {
    setInputHandleValue(e.target.value);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && inputHandleValue.trim() !== "") {
      const userMsg = {
        from: "user",
        text: inputHandleValue,
      };
      setMessages((prev) => [...prev, userMsg]);

      dispatch(
        askChatbotQuestion({
          prompt: inputHandleValue,
          jwt: localStorage.getItem("jwt"),
        })
      );

      setInputHandleValue("");
    }
  };

  useEffect(() => {
    if (chatbot.messages.length > 0) {
      const lastReply = chatbot.messages[chatbot.messages.length - 1];

      setMessages((prev) => [
        ...prev,
        { from: "bot", text: lastReply.data || lastReply.message || lastReply },
      ]);
    }
  }, [chatbot.messages]);

  // for auto scroll to bottom when new message arrives
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handlecategoryChange = (cat) => {
    setCategory(cat);
  };

  return (
    <div className="relative">
      <div className="lg:flex">
        <div className="lg:w-[55%] lg:border-r">
          <div className="p-3 flex items-center gap-4">
            <Button
              onClick={() => handlecategoryChange("all")}
              variant={category === "all" ? "default" : "outline"}
              className="rounded-full"
            >
              All
            </Button>

            <Button
              onClick={() => handlecategoryChange("top50")}
              variant={category === "top50" ? "default" : "outline"}
              className="rounded-full"
            >
              Top50
            </Button>

            <Button
              onClick={() => handlecategoryChange("topGainers")}
              variant={category === "topGainers" ? "default" : "outline"}
              className="rounded-full sm:block hidden"
            >
              Top Gainers
            </Button>

            <Button
              onClick={() => handlecategoryChange("topLosers")}
              variant={category === "topLosers" ? "default" : "outline"}
              className="rounded-full sm:block hidden"
            >
              Top Losers
            </Button>
          </div>

          <AssetTable
            coin={category === "top50" ? coinState.top50 : coinState.coinList}
            category={category}
          />

          <div>
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#">1</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationEllipsis />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>

        <div className="hidden lg:block lg:w-[45%] p-5">
          <StockChart coinId={"ETH"} />

          <div className="flex gap-5 items-center">
            <div>
              <Avatar>
                <AvatarImage
                  src={
                    "https://cdn.pixabay.com/photo/2021/02/17/13/47/bitcoin-6024248_1280.jpg"
                  }
                />
              </Avatar>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <p>ETH</p>
                <DotIcon className="text-gray-400" />
                <p className="text-gray-400">Ethereum</p>
              </div>

              <div className="flex items-end gap-2">
                <p className="text-xl font-bold">5464</p>
                <p className="text-red-600">
                  <span>-1319049822</span>
                  <span>(-0.29803%)</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="absolute bottom-5 right-5 z-40 flex flex-col justify-end items-end gap-2">
        {isBotRelease && (
          <div className="rounded-md w-[15rem] md:w-[25rem] h-[70vh] bg-slate-900 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center border-b px-6 h-[12%]">
              <p>Chat Bot</p>
              <Button variant="ghost" size="icon" onClick={handleBotRelease}>
                <Cross1Icon />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-2 space-y-4 scroll-container">
              <div className="self-start">
                <div className="px-5 py-2 rounded-md bg-slate-800 w-fit">
                </div>
              </div>

              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${
                    msg.from === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-2 rounded-md text-white ${
                      msg.from === "user" ? "bg-blue-600" : "bg-slate-800"
                    }`}
                  >
                    <p className="break-words">{msg.text}</p>
                  </div>
                </div>
              ))}

              {/* Auto scroll anchor */}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="border-t h-[12%]">
              <Input
                className="w-full h-full border-none outline-none bg-transparent"
                placeholder="write prompt"
                onChange={handleChange}
                value={inputHandleValue}
                onKeyPress={handleKeyPress}
              />
            </div>
          </div>
        )}

        {/* Open Chat Button */}
        <div className="relative  sm:w-[10rem] w-[8rem] cursor-pointer group">
          <Button
            className="w-full h-[3rem] gap-2 items-center bg-white text-black"
            onClick={handleBotRelease}
          >
            <MessageCircle
              size={30}
              className="fill-[#1e293b] -rotate-90 stroke-none group-hover:fill-[#1a1a1a]"
            />
            <span className="sm:text-2xl text-xl">Chat Bot</span>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;