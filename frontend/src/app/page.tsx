"use client";
import { TypeAnimation } from "react-type-animation";
import HackathonCard from "./hackathonCard";

export default function Home() {
  return (
    <main className="min-h-screen w-full box-border relative isolate overflow-x-hidden text-white antialiased before:content-[''] before:fixed before:inset-0 before:-z-10 before:bg-[url('/space.png')] before:bg-cover before:bg-center before:bg-no-repeat">

      {/* Header */}
      <header className="w-full flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-10 py-4 sm:py-5">

        {/* <h1 className="flex-1 text-center text-[clamp(1.5rem,1.1rem+2vw,2.5rem)] leading-tight font-black text-[#E6C6FF] font-serif">
          HACKHUB
        </h1> */}

      <h1 className="flex-1 text-center text-[clamp(1.5rem,1.1rem+2vw,2.5rem)] leading-tight font-black text-[#E6C6FF] font-serif">
  <TypeAnimation
    sequence={[
      "HACKHUB",
      2000,
      "",
      800,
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
            // value={search}
            // onChange={(e) => setSearch(e.target.value)}
          />

        </form>

      </section>


      {/* Hackathon Cards */}
      <section className="w-full px-4 sm:px-6 lg:px-10 pb-8">

        <div className="grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">

          <HackathonCard
            title="FLOW TO THE FUTURE"
            image="/hack1.png"
            tracks={["FinTech", "Social Impact"]}
            registrationEnds="31 May, 2027"
            startDate="15 June, 2027"
            endDate="15 July, 2027"
          />

          <HackathonCard
            title="CODE NEXUS"
            image="/code_nexus.png"
            tracks={["Web Development", "Cybersecurity"]}
            registrationEnds="10 Feb, 2027"
            startDate="14 Feb, 2027"
            endDate="16 Feb, 2027"
          />

          <HackathonCard
            title="INNOVATE X"
            image="/innovate.png"
            tracks={["Smart Cities", "Digital Transformation"]}
            registrationEnds="5 Jan, 2027"
            startDate="10 Jan, 2027"
            endDate="10 Feb, 2027"
          />

          <HackathonCard
            title="ECO SOLVE"
            image="/eco.png"
            tracks={["Renewable Energy", "Water Conservation"]}
            registrationEnds="20 Feb, 2027"
            startDate="1 March, 2027"
            endDate="3 March, 2027"
          />

          <HackathonCard
            title="LAUNCH PAD"
            image="/launch_pad.png"
            tracks={["E-Commerce", "Business Automation"]}
            registrationEnds="15 Jan, 2027"
            startDate="25 Jan, 2027"
            endDate="25 Feb, 2027"
          />

          <HackathonCard
            title="DATA QUEST"
            image="/data_quest.png"
            tracks={["Artificial Intelligence", "Computer Vision"]}
            registrationEnds="31 Jan, 2027"
            startDate="5 Feb, 2027"
            endDate="7 Feb, 2027"
          />

          <HackathonCard
            title="TECH SYNC"
            image="/tech_sync.png"
            tracks={["Robotics", "Embedded Systems"]}
            registrationEnds="15 March, 2027"
            startDate="20 March, 2027"
            endDate="20 April, 2027"
          />

        </div>

      </section>

    </main>
  );
}