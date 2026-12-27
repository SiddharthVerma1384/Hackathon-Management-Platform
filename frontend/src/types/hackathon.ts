
export interface Hackathon {
  title: string;
  image: string;
  tracks: string[];
  registrationEnds: string;
  startDate: string;
  endDate: string;
}

export interface HackathonCardProps extends Hackathon {
  className?: string;
}

export interface HackathonListingProps {
  hackathons: Hackathon[];
}
