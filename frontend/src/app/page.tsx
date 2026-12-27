
import HackathonListing from "@/components/HackathonListing";
import type { Hackathon } from "@/types/hackathon";

const hackathons: Hackathon[] = [
  {
    title: "FLOW TO THE FUTURE",
    image: "/hack1.png",
    tracks: ["FinTech", "Social Impact"],
    registrationEnds: "31 May, 2027",
    startDate: "15 June, 2027",
    endDate: "15 July, 2027",
  },
  {
    title: "CODE NEXUS",
    image: "/code_nexus.png",
    tracks: ["Web Development", "Cybersecurity"],
    registrationEnds: "10 Feb, 2027",
    startDate: "14 Feb, 2027",
    endDate: "16 Feb, 2027",
  },
  {
    title: "INNOVATE X",
    image: "/innovate.png",
    tracks: ["Smart Cities", "Digital Transformation"],
    registrationEnds: "5 Jan, 2027",
    startDate: "10 Jan, 2027",
    endDate: "10 Feb, 2027",
  },
  {
    title: "ECO SOLVE",
    image: "/eco.png",
    tracks: ["Renewable Energy", "Water Conservation"],
    registrationEnds: "20 Feb, 2027",
    startDate: "1 March, 2027",
    endDate: "3 March, 2027",
  },
  {
    title: "LAUNCH PAD",
    image: "/launch_pad.png",
    tracks: ["E-Commerce", "Business Automation"],
    registrationEnds: "15 Jan, 2027",
    startDate: "25 Jan, 2027",
    endDate: "25 Feb, 2027",
  },
  {
    title: "DATA QUEST",
    image: "/data_quest.png",
    tracks: ["Artificial Intelligence", "Computer Vision"],
    registrationEnds: "31 Jan, 2027",
    startDate: "5 Feb, 2027",
    endDate: "7 Feb, 2027",
  },
  {
    title: "TECH SYNC",
    image: "/tech_sync.png",
    tracks: ["Robotics", "Embedded Systems"],
    registrationEnds: "15 March, 2027",
    startDate: "20 March, 2027",
    endDate: "20 April, 2027",
  },
];

export default function Home() {
  return <HackathonListing hackathons={hackathons} />;
}
