"use client"
import Image from 'next/image';
import MenuBar from './Menubar';
import { userCounterStore } from '@/store/useUserstore';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import Avatar from './Avatar';

const Header = () => {
  const { isOpen, onclose, onopen } = userCounterStore();
  const { data: session, status } = useSession();
  const [base, setbase] = useState("");

  // NEW: show/hide navbar state
  const [showNav, setShowNav] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setbase(window.location.origin);
    }
  }, []);

  useEffect(() => {
    console.log("Session changes:- ", session, status)
  }, [session, status]);

  const pathname = usePathname();

  // NEW: reveal navbar on route change (optional but nice)
  useEffect(() => {
    setShowNav(true);
  }, [pathname]);

  // NEW: scroll direction detection (minimal + smooth)
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const threshold = 6; // avoids jitter on tiny scrolls

    const onScroll = () => {
      const currentY = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (currentY > lastY && currentY - lastY > threshold && currentY > 50) {
            setShowNav(false); // scrolling down -> hide
          } else if (lastY - currentY > threshold || currentY <= 50) {
            setShowNav(true); // scrolling up/top -> show
          }
          lastY = currentY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    
    { href: "/add-contact", label: "Add-Contact" },
    ...(session? [{ href: "/dashboard", label: "Dashboard" }] : [])
  ];

  return (
    <nav
      className={
        `dark:bg-gray-900 sticky w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600
         transition-transform duration-300 will-change-transform
         ${showNav ? 'translate-y-0' : '-translate-y-full'}`
      }
    >
      {isOpen && <MenuBar onClose={onclose} />}
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto mr-6 p-4 md:justify-between">
        <a href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          {/* Note: Next.js expects '/logo01.png' (no '/public'), but keeping as-is to avoid breaking */}
          <Image src="/public/logo01.png" alt="Buzz Logo" width={50} height={50} />
          <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">Buzz</span>
        </a>

        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          {session ? (
            <div className='flex items-center justify-center gap-4'>
              <button
                onClick={() => signOut({ callbackUrl: `/` })}
                type="button"
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300
                           font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700
                           dark:focus:ring-blue-800 hidden lg:flex cursor-pointer"
              >
                Logout
              </button>
              {/* <Avatar /> */}
            </div>
          ) : (
            <div className='flex items-center justify-center gap-4'>
              <Link
                href={'/signup'}
                type="button"
                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300
                           font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700
                           dark:focus:ring-blue-800 hidden lg:flex"
              >
                Get started
              </Link>
              <Link
                href={'/signin'}
                type="button"
                className="text-white bg-yellow-700 hover:bg-yellow-800 focus:ring-4 focus:outline-none focus:ring-yellow-300
                           font-medium rounded-xl text-sm px-4 py-2 text-center dark:bg-yellow-600 dark:hover:bg-yellow-700
                           dark:yellow:ring-blue-800 hidden lg:flex"
              >
                Login →
              </Link>
            </div>
          )}

          <button
            onClick={onopen}
            data-collapse-toggle="navbar-sticky"
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg lg:hidden
                       hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400
                       dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-sticky"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M1 1h15M1 7h15M1 13h15"/>
            </svg>
          </button>
        </div>

        <div className="items-center justify-between hidden w-full md:flex md:w-auto md:order-1" id="navbar-sticky">
          <ul className="flex flex-col p-4 md:p-0 lg:visible mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50
                         md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white
                         dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block py-2 px-3 rounded-sm md:p-0 ${
                      isActive
                        ? "text-white bg-blue-700 md:bg-transparent md:text-blue-700 md:dark:text-blue-500"
                        : "text-gray-900 hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Header
