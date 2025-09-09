// components/UserAvatarMenu.tsx
"use client";

import { useSession, signOut } from "next-auth/react";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FiLogOut, FiSettings, FiUser } from "react-icons/fi";

export default function Avatar() {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (!session?.user) return null;

  const { name, image, email } = session.user;
  const phone = (session.user as any).phone || "Not linked";

  return (
    <div className="relative inline-block text-left" ref={menuRef}>
      {/* Avatar Button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="rounded-full border-2 border-gray-600 hover:border-gray-400 transition"
      >
        <Image
          src={image || "/public.logo01.png"}
          alt="User Avatar"
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
      </button>

      {/* Dropdown Panel */}
      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-gray-800 text-white rounded-lg shadow-lg z-50 p-4 space-y-3">
          <div className="flex items-center gap-3">
            <Image
              src={image || "/default-avatar.png"}
              alt="User Avatar"
              width={48}
              height={48}
              className="rounded-full object-cover border border-gray-600"
            />
            <div className="truncate">
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-gray-400">{phone}</p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-3 space-y-2">
            <button className="flex items-center gap-2 w-full text-left text-sm text-gray-300 hover:text-white">
              <FiUser /> Profile
            </button>
            <button className="flex items-center gap-2 w-full text-left text-sm text-gray-300 hover:text-white">
              <FiSettings /> Settings
            </button>
          </div>

          <button
            onClick={() => signOut({ callbackUrl: "/signin" })}
            className="flex items-center justify-center gap-2 w-full mt-3 px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded transition"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      )}
    </div>
  );
}
