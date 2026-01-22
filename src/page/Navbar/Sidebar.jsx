import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";
import { logout } from "@/state/Authh/Action";
import {
  ActivityLogIcon,
  BookmarkIcon,
  DashboardIcon,
  HomeIcon,
  PersonIcon,
  ExitIcon,
} from "@radix-ui/react-icons";
// import { CreditCardIcon } from "lucide-react";
import { LandmarkIcon, WalletIcon, CreditCardIcon } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const menu = [
  { name: "Home", path: "/", icon: HomeIcon },
  { name: "portfolio", path: "/portfolio", icon: DashboardIcon },
  { name: "WatchList", path: "/watchlist", icon: BookmarkIcon },
  { name: "Activity", path: "/activity", icon: ActivityLogIcon },
  { name: "Wallet", path: "/wallet", icon: WalletIcon },
  { name: "Payment Detais", path: "/payment-details", icon: LandmarkIcon },
  { name: "Withdrawl", path: "/withdrawl", icon: CreditCardIcon },
  { name: "Profile", path: "/profile", icon: PersonIcon },
  { name: "Logout", path: "/logout", icon: ExitIcon },
];

// const Sidebar = () => {

//   const navigate = useNavigate();
//   const dispatch = useDispatch()

//   const handleLogout = ()=> {
//     dispatch(logout())
//   }

//   return (
//     <div className="mt-8 space-y-2">
//       {menu.map((item, index) => {
//         const Icon = item.icon;
//         return (
//           <SheetClose className="w-full">
//           <Button
//             key={index}
//             variant="outline"
//             className="w-full justify-start gap-4 py-6 text-base cursor-pointer"
//             onClick={() => {
//               navigate(item.path)
//               if (item.name == "Logout"){
//                 handleLogout()
//               }
//             }

//             }
//           >
//             <span className="p-4">
//                <Icon className="h-6 w-6" />
//             </span>
//             {item.name}
//           </Button>
//           </SheetClose>
//         );
//       })}
//     </div>
//   );
// };

const Sidebar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => dispatch(logout());

  return (
    <div className="mt-8 space-y-2">
      {menu.map((item, index) => {
        const Icon = item.icon;
        return (
          <Button
            key={index}
            variant="outline"
            className="w-full justify-start gap-4 py-6 text-base cursor-pointer"
            onClick={() => {
              if (item.name === "Logout") {
                handleLogout();
                navigate("/signin");
              } else {
                navigate(item.path);
              }
            }}
          >
            <SheetClose className="flex w-full items-center gap-4">
              <span className="p-4">
                <Icon className="h-6 w-6" />
              </span>
              {item.name}
            </SheetClose>
          </Button>
        );
      })}
    </div>
  );
};

export default Sidebar;
