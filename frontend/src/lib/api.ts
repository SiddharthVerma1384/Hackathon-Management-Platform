const API_URL = "http://127.0.0.1:8000";

export async function getHackathons() {
  const response = await fetch(`${API_URL}/hackathons`);

  if (!response.ok) {
    throw new Error("Failed to fetch hackathons");
  }

  return await response.json();
}