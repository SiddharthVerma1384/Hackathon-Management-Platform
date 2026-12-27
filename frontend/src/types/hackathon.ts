export interface Hackathon {
  hack_id: number;
  hack_name: string;
  image_url: string | null;
  eligibility: string | null;
  min_team_size: number | null;
  max_team_size: number | null;
  location: string | null;
  prize_pool: string | null;
  registration_deadline: string | null;
  tracks: string[];
  start_date: string;
  end_date: string;
}

export interface HackathonCardProps {
  hack_id: number;
  title: string;
  image: string | null;
  tracks: string[];
  registrationEnds: string;
  startDate: string;
  endDate: string;
  className?: string;
}
