
"use client";

import { TypeAnimation } from "react-type-animation";
import HackathonCard from "./hackathonCard";
import Container from "@/components/container/Container";
import { useEffect, useState } from "react";
import { getHackathons } from "@/lib/api";


interface Hackathon {
  hack_id: number;
  hack_name: string;
  start_date: string;
  end_date: string;
  image_url: string;
  reg_date: string;
}

export default function Home() {

  // 1. States
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 2. API call
  useEffect(() => {
    async function fetchHackathons() {
      try {
        const data = await getHackathons();
        setHackathons(data);
      } catch (err) {
        setError("Unable to load hackathons.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchHackathons();
  }, []);


  return (
    <main className="min-h-screen w-full box-border relative isolate overflow-x-hidden text-white antialiased before:content-[''] before:fixed before:inset-0 before:-z-10 before:bg-[url('/space.png')] before:bg-cover before:bg-center before:bg-no-repeat">

      {/* Header */}
      <header className="w-full flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 py-4 sm:py-5">

        <h1 className="flex-1 md:ml-50 text-center text-[clamp(1.5rem,1.1rem+2vw,2.5rem)] leading-tight font-black text-[#E6C6FF] font-serif">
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

        <div className="flex items-center gap-3 sm:gap-6 text-[clamp(0.875rem,0.8rem+0.3vw,1.125rem)] font-medium shrink-0">

          <p className="cursor-pointer select-none py-2 transition duration-200 hover:text-[#E6C6FF] active:text-[#E6C6FF] active:scale-95">
            Sign up
          </p>

          <p className="cursor-pointer select-none py-2 transition duration-200 hover:text-[#E6C6FF] active:text-[#E6C6FF] active:scale-95">
            Login
          </p>

        </div>
      </header>

      {/* Search Box */}
      <section className="w-full px-4 sm:px-6 lg:px-10 mb-6 sm:mb-8">

        <form className="flex items-center gap-3 w-full sm:w-[350px] lg:w-[400px] px-4 py-3 bg-[rgba(20,10,45,0.8)] border border-white/20 rounded-xl shadow-[0_8px_25px_rgba(0,0,0,0.4)]">

          <span className="text-[#E6C6FF] text-2xl leading-none">
            ⌕
          </span>

          <input
            type="search"
            placeholder="Search hackathons..."
            className="flex-1 min-w-0 bg-transparent border-none outline-none text-white text-base placeholder:text-white/70"
          />

        </form>
      </section>

      {/* Hackathon Cards */}
      <Container className="w-full px-4 sm:px-6 lg:px-10 pb-8 grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">

        {hackathons.map((hackathon) => (
        <HackathonCard
          image={hackathon.image_url}
          title={hackathon.hack_name}
          tracks={[]}
          registrationEnds={hackathon.reg_date}
          startDate={hackathon.start_date}
          endDate={hackathon.end_date}
        />
      ))}
      </Container>

    </main>
  );
}
