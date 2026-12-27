"use client";

import { useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";

import HackathonCard from "@/app/hackathonCard";
import Container from "@/components/container/Container";
import { getHackathons } from "@/lib/api";
import type { Hackathon } from "@/types/hackathon";

function formatDate(value: string | null) {
  if (!value) return "Not specified";
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function HackathonListing() {
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getHackathons()
      .then((data) => {
        if (active) setHackathons(data);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : "Unable to load hackathons.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredHackathons = useMemo(() => {
    const query = search.trim().toLowerCase();
    return hackathons.filter(
      (hackathon) =>
        hackathon.hack_name.toLowerCase().includes(query) ||
        hackathon.tracks.some((track) => track.toLowerCase().includes(query)),
    );
  }, [hackathons, search]);

  return (
    <main className="w-full box-border text-white">
      <section className="mb-6 w-full px-4 sm:mb-8 sm:px-6 lg:px-10">
        <label className="flex w-full items-center gap-3 rounded-xl border border-white/20 bg-[rgba(20,10,45,0.8)] px-4 py-3 shadow-[0_8px_25px_rgba(0,0,0,0.4)] sm:w-[350px] lg:w-[400px]">
          <Search aria-hidden="true" className="h-5 w-5 text-[#E6C6FF]" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search hackathons..."
            aria-label="Search hackathons by name or track"
            className="min-w-0 flex-1 border-none bg-transparent text-base text-white outline-none placeholder:text-white/70"
          />
        </label>
      </section>

      {loading ? (
        <p className="px-4 py-10 text-center text-white/70" role="status">
          Loading hackathons...
        </p>
      ) : error ? (
        <p className="px-4 py-10 text-center text-red-300" role="alert">
          {error}
        </p>
      ) : (
        <Container className="grid w-full grid-cols-1 gap-4 px-4 pb-8 min-[520px]:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-3 lg:gap-8 lg:px-10 xl:grid-cols-4">
          {filteredHackathons.length > 0 ? (
            filteredHackathons.map((hackathon) => (
              <HackathonCard
                key={hackathon.hack_id}
                hack_id={hackathon.hack_id}
                title={hackathon.hack_name}
                image={hackathon.image_url}
                tracks={hackathon.tracks}
                registrationEnds={formatDate(hackathon.registration_deadline)}
                startDate={formatDate(hackathon.start_date)}
                endDate={formatDate(hackathon.end_date)}
              />
            ))
          ) : (
            <p className="col-span-full py-10 text-center text-white/70">
              {search
                ? `No hackathons found matching ${search}.`
                : "No hackathons are available yet."}
            </p>
          )}
        </Container>
      )}
    </main>
  );
}
