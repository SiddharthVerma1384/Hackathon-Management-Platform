import Image from "next/image";
import HackathonCard from "./hackathonCard";
export default function Home() {
  return (
    <div>
      <div className="header">
        <h1> HACKHUB </h1>
        <p className="signup"> Sign up </p>
        <p className="login"> Login </p>
      </div>

      <form className="search-box">
        <span className="search-icon">⌕</span>
        <input
          type="search"
          placeholder="Search hackathons..."
          // value={search}
          // onChange={(e) => setSearch(e.target.value)}
        />
      </form>


      {/* <div className="H1">
        <img className="h1_img" src="/hack1.png" alt="Hackathon1" width={400} height={200} />
        <b className="name1">FLOW TO THE FUTURE</b>

        <div className="tracks">
          <p className="track">FinTech</p>
          <p className="track">Social Impact</p>
        </div>

        <div className="dates">
          <p className="reg">Registration Ends: 31 May, 2027</p>
          <p className="start">
            Start Date: 15 June, 2027
          </p>
          <p className="end">
            End Date: 15 July, 2027
          </p>
        </div>

        <div className="register">
          <p> Register/Login </p>
        </div>
      </div> */}
      {/* <div className={`w-full m-5 ml-8 mr-8 p-4 flex flex-wrap gap-8`}> */}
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
        tracks={["Smart Cities","Digital Transformation"]}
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
