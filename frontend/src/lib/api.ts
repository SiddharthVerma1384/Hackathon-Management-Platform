import type { Hackathon } from "@/types/hackathon";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, { cache: "no-store" });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(
      detail || `Request failed with status ${response.status}.`,
    );
  }
  return response.json() as Promise<T>;
}

export function getHackathons(): Promise<Hackathon[]> {
  return getJson<Hackathon[]>("/hackathons");
}

export function getHackathon(hackathonId: number): Promise<Hackathon> {
  return getJson<Hackathon>(`/hackathons/${hackathonId}`);
}
