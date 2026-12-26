import Image from "next/image";

export default function Home() {
  return (
    <div>
      <div className="header">
        <h1> HACKATHON MANAGEMENT PLATFORM </h1>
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

      <div className="H1">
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
          <p> Register </p>
        </div>
      </div>
    </div>
  );
}
