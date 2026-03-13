// MenuBar.tsx
import React, { useState, useEffect } from "react";
import { X } from "lucide-react"; // Close icon
import Link from "next/link";
import { userCounterStore } from "@/store/useUserstore";
import { signOut, useSession } from "next-auth/react";

interface MenuBarProps {
  onClose: () => void;
}

const MenuBar: React.FC<MenuBarProps> = ({ onClose }) => {
  const { data: session, status } = useSession();
  const { onclose } = userCounterStore();
  const [isVisible, setIsVisible] = useState(false);

  // Trigger animation after mounting
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 10); // small delay for animation trigger
    return () => clearTimeout(timer);
  }, []);

  // Handle closing with animation
  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 300); // match the duration of transition
  };

  return (
    <div
      className={`fixed top-0 right-0 w-full pb-12 bg-black text-white flex flex-col items-center justify-between transform transition-all duration-300 ease-out origin-top
        ${isVisible ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"}
      `}
    >
      {/* Header */}
      <div className="flex w-full items-end justify-end pr-8 h-12">
        <button onClick={handleClose} aria-label="Close Menu">
          <X size={24} />
        </button>
      </div>

      {/* Title */}
      <div className="flex items-center justify-around w-full pb-6 mx-14">
        <h1 className="text-4xl font-bold">Menu</h1>
      </div>

      {/* Menu Buttons */}
      <nav className="flex flex-col items-center gap-6 text-lg w-full py-8">
        <Link
          href={"/"}
          onClick={onclose}
          className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-20 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        >
          HOME
        </Link>
        <Link
          href={"/about"}
          onClick={onclose}
          className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-20 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        >
          ABOUT
        </Link>
        {session ? (
          <Link
          href={"/dashboard"}
          onClick={onclose}
          className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-15 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        >
          DASHBOARD
        </Link>
        ) : (
          <Link
          href={"/signin"}
          onClick={onclose}
          className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-20 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        >
          SIGN-IN
        </Link>
        )}
        {session ? (
          <button
          onClick={() => signOut({ callbackUrl: "/"})}
          className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-20 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        >
          LOGOUT
        </button>
        ) : (
          <Link
          href={"/signup"}
          onClick={onclose}
          className="inline-flex h-12 animate-shimmer items-center justify-center rounded-md border border-slate-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] bg-[length:200%_100%] px-20 font-medium text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
        >
          SIGN-UP
        </Link>
        )}
      </nav>

      {/* Footer with running text */}
      <footer className="w-full py-2 border-t border-gray-700 bg-slate-500">
        <div className="overflow-hidden whitespace-nowrap w-full flex justify-center">
          <div className="inline-block animate-marquee text-sm">
            © Kaif Khan 2025 — All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
export default MenuBar;

/* Add in globals.css if not already there */
