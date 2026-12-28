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

function normalizeTracks(value: unknown): string[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((track) =>
    typeof track === "string"
      ? track
          .split(",")
          .map((part) => part.trim())
          .filter(Boolean)
      : [],
  );
}

function normalizeHackathon(hackathon: Hackathon): Hackathon {
  return {
    ...hackathon,
    tracks: normalizeTracks(hackathon.tracks),
  };
}

export async function getHackathons(): Promise<Hackathon[]> {
  const hackathons = await getJson<Hackathon[]>("/hackathons");
  return hackathons.map(normalizeHackathon);
}

export async function getHackathon(hackathonId: number): Promise<Hackathon> {
  const hackathon = await getJson<Hackathon>(`/hackathons/${hackathonId}`);
  return normalizeHackathon(hackathon);
}
