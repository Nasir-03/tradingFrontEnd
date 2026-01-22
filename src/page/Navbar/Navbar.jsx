import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DragHandleHorizontalIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import Sidebar from "./Sidebar";
import { useDispatch, useSelector } from "react-redux";
import { store } from "@/state/Store";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { auth } = useSelector((store) => store);
  const navigate = useNavigate();

  return (
    <div
      className="px-2 py-3 border-b z-50 bg-background bg-opacity-0 sticky
        top-0 left-0 right-0 flex justify-between items-center"
    >
      <div className="flex items-center gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full h-11 w-11 cursor-pointer"
            >
              <DragHandleHorizontalIcon className="scale-175" />
            </Button>
          </SheetTrigger>
          <SheetContent
            className="w-72 border-r-0 flex flex-col justify-center bg-slate-900"
            side="left"
          >
            <SheetHeader>
              {/* <SheetTitle>
                     <div className='text-3xl flex justify-center items-center gap-1'>
                         <Avatar>
                              <AvatarImage src="https://cdn.pixabay.com/photo/2022/03/03/16/35/nft-7045692_1280.png" />
                         </Avatar>

                         <div>
                            <span className='font-bold text-orange-700'>Nasir</span>
                            <span>Trade</span>
                         </div>
                     </div>
                  </SheetTitle>
                  <Sidebar /> */}

              <SheetTitle>
                <div className="flex items-center gap-3 mb-6">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="https://cdn.pixabay.com/photo/2022/03/03/16/35/nft-7045692_1280.png" />
                  </Avatar>

                  <div className="text-xl font-semibold">
                    <span className="text-orange-600">Nasir</span>
                    <span>Trade</span>
                  </div>
                </div>
              </SheetTitle>

              <div>
                <Sidebar />
              </div>
            </SheetHeader>
          </SheetContent>
        </Sheet>

        <p
          className="text-xl lg:text-base cursor-pointer"
          onClick={() => navigate("/")}
        >
          Nasir Trading
        </p>

        <div className="p-0 ml-9 hidden md:block">
          <Button
            variant="outline "
            className="flex items-center gap-3 border bg-gray-800 border-gray-600"
          >
            <MagnifyingGlassIcon className="" />
            <span>Search</span>
          </Button>
        </div>
      </div>

      <div>
        <Avatar className="bg-red-500">
          <AvatarFallback>
            {auth.user?.fullName[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
};

export default Navbar;
