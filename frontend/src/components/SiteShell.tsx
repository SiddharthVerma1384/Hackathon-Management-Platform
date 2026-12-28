
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TypeAnimation } from "react-type-animation";

export default function SiteShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isAuthPage =
    pathname === "/login" || pathname === "/signup";

  return (
    <div className="relative isolate min-h-screen w-full overflow-x-hidden text-white antialiased">

      {/* Common Space Background */}
      <div
        className={`pointer-events-none fixed inset-0 -z-10 bg-[url('/space.png')] bg-cover bg-center bg-no-repeat ${
          isAuthPage ? "blur-[5px] scale-105" : ""
        }`}
      />

      {/* Common Header */}
    <header className="relative z-20 flex w-full flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5 lg:px-10">

      {/* Empty left section for alignment */}
      <div className="hidden md:block md:flex-1" />

      {/* Animated Heading */}
      <h1 className="flex-1 h-15 text-left md:text-center text-[clamp(1.5rem,1.1rem+2vw,2.5rem)] leading-tight font-black text-[#E6C6FF] font-serif">
        <TypeAnimation
          sequence={[
            "HACKHUB",
            2000,
            "",
            1000,
          ]}
          speed={50}
          deletionSpeed={50}
          repeat={Infinity}
          cursor={false}
        />
      </h1>

      {/* Navigation - Only on Home */}
      {!isAuthPage ? (
        <nav className="flex shrink-0 items-center justify-center gap-3 sm:gap-6 md:flex-1 md:justify-end text-[clamp(0.875rem,0.8rem+0.3vw,1.125rem)] font-medium">

          <Link
            href="/signup"
            className="cursor-pointer select-none py-2 transition duration-200 hover:text-[#E6C6FF] active:text-[#E6C6FF] active:scale-95"
          >
            Sign up
          </Link>

          <Link
            href="/login"
            className="cursor-pointer select-none py-2 transition duration-200 hover:text-[#E6C6FF] active:text-[#E6C6FF] active:scale-95"
          >
            Login
          </Link>

        </nav>
      ) : (
        <div className="hidden md:block md:flex-1" />
      )}

    </header>

      {/* Current Page Content */}
      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
}
