
"use client";

import { useState } from "react";

import HackathonCard from "@/app/hackathonCard";
import Container from "@/components/container/Container";
import type { HackathonListingProps } from "@/types/hackathon.ts";

export default function HackathonListing({
  hackathons,
}: HackathonListingProps) {
  const [search, setSearch] = useState("");

  const filteredHackathons = hackathons.filter((hackathon) => {
    const query = search.trim().toLowerCase();

    const matchesTitle = hackathon.title
      .toLowerCase()
      .includes(query);

    const matchesTracks = hackathon.tracks.some((track) =>
      track.toLowerCase().includes(query)
    );

    return matchesTitle || matchesTracks;
  });

  return (
    <main className="w-full box-border text-white">

      {/* Search Box */}
      <section className="mb-6 w-full px-4 sm:mb-8 sm:px-6 lg:px-10">
        <div
          role="search"
          className="flex w-full items-center gap-3 rounded-xl border border-white/20 bg-[rgba(20,10,45,0.8)] px-4 py-3 shadow-[0_8px_25px_rgba(0,0,0,0.4)] sm:w-[350px] lg:w-[400px]"
        >
          <span className="text-2xl leading-none text-[#E6C6FF]">
            ⌕
          </span>

          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search hackathons..."
            aria-label="Search hackathons by name or track"
            className="min-w-0 flex-1 border-none bg-transparent text-base text-white outline-none placeholder:text-white/70"
          />
        </div>
      </section>

      {/* Hackathon Cards */}
      <Container className="grid w-full grid-cols-1 gap-4 px-4 pb-8 min-[520px]:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-3 lg:gap-8 lg:px-10 xl:grid-cols-4">

        {filteredHackathons.length > 0 ? (
          filteredHackathons.map((hackathon) => (
            <HackathonCard
              key={hackathon.title}
              title={hackathon.title}
              image={hackathon.image}
              tracks={hackathon.tracks}
              registrationEnds={hackathon.registrationEnds}
              startDate={hackathon.startDate}
              endDate={hackathon.endDate}
            />
          ))
        ) : (
          <p className="col-span-full py-10 text-center text-white/70">
           {` No hackathons found matching ${search}.`}
          </p>
        )}

      </Container>
    </main>
  );
}
