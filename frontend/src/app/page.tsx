
import HackathonCard from "./hackathonCard";

export default function Home() {
  return (
    <div
      className="min-h-screen w-full bg-[url('/space.png')] bg-cover bg-center bg-fixed bg-no-repeat text-white box-border"
    >
      {/* Header */}
      <div className="flex items-center gap-6 mt-5 mb-10 px-4 flex-wrap justify-center min-[901px]:flex-nowrap">

        <h1 className="flex-1 m-0 text-center text-[clamp(1.4rem,5vw,2.5rem)] font-black text-[#E6C6FF] font-serif min-[901px]:ml-[200px]">
          HACKHUB
        </h1>

        <p className="m-0 cursor-pointer">
          Sign up
        </p>

        <p className="m-0 mr-5 cursor-pointer">
          Login
        </p>

      </div>

      {/* Search Box */}
      <form className="flex items-center gap-2.5 w-[300px] max-w-[calc(100%-32px)] ml-[50px] p-[10px_15px] bg-[rgba(20,10,45,0.8)] border border-white/20 rounded-[10px] shadow-[0_8px_25px_rgba(0,0,0,0.4)]">

        <span className="text-lavender text-[22px] text-[#E6C6FF]">
          ⌕
        </span>

        <input
          type="search"
          placeholder="Search hackathons..."
          className="flex-1 min-w-0 bg-transparent border-none outline-none text-white text-[15px] placeholder:text-white/60"
          // value={search}
          // onChange={(e) => setSearch(e.target.value)}
        />

      </form>

      {/* Hackathon Cards */}
      <div className="w-full px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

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
    </div>
  );
}
