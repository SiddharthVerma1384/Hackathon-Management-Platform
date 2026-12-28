"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import { getHackathon } from "@/lib/api";
import type { Hackathon } from "@/types/hackathon";

function formatDate(value: string | null) {
  if (!value) return "Not specified";
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function HackathonDetails() {
  const params = useParams<{ hackId: string }>();
  const hackId = params?.hackId;
  const id = Number(hackId);
  const validId = Boolean(hackId) && Number.isInteger(id) && id > 0;
  const [hackathon, setHackathon] = useState<Hackathon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!validId) return;

    let active = true;
    getHackathon(id)
      .then((data) => {
        if (active) setHackathon(data);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(
            cause instanceof Error
              ? cause.message
              : "Unable to load this hackathon.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, validId]);

  if (!validId) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 text-center text-white">
        <p role="alert" className="text-red-300">Invalid hackathon.</p>
        <Link href="/" className="mt-6 inline-block text-purple-300 hover:underline">
          Back to hackathons
        </Link>
      </main>
    );
  }
  if (loading) {
    return <p className="px-4 py-12 text-center text-white/70">Loading details...</p>;
  }
  if (error || !hackathon) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-12 text-center text-white">
        <p role="alert" className="text-red-300">
          {error || "Hackathon not found."}
        </p>
        <Link href="/" className="mt-6 inline-block text-purple-300 hover:underline">
          Back to hackathons
        </Link>
      </main>
    );
  }

  const teamSize =
    hackathon.min_team_size == null && hackathon.max_team_size == null
      ? "Not specified"
      : `${hackathon.min_team_size ?? "?"}–${hackathon.max_team_size ?? "?"} members`;

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-12 text-white sm:px-6">
      <Link href="/" className="mb-5 inline-block text-purple-300 hover:underline">
        ← All hackathons
      </Link>
      <section className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 shadow-xl backdrop-blur-lg">
        {hackathon.image_url && (
          <img
            src={hackathon.image_url}
            alt={hackathon.hack_name}
            className="max-h-90 w-300 p-15 pb-8"
          />
        )}
        <div className="space-y-6 p-5 sm:p-8">
          <div>
            <h2 className="text-3xl font-bold">{hackathon.hack_name}</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {hackathon.tracks.map((track) => (
                <span
                  key={track}
                  className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800"
                >
                  {track}
                </span>
              ))}
            </div>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Registration closes</dt>
              <dd>{formatDate(hackathon.registration_deadline)}</dd>
            </div>
          </dl>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Hackathon Starts</dt>
              <dd>{formatDate(hackathon.start_date)}</dd>
            </div>
            <div>
              <dt className="font-semibold">Hackathon Ends</dt>
              <dd>{formatDate(hackathon.end_date)}</dd>
            </div>
            <div>
              <dt className="font-semibold">Eligibility</dt>
              <dd>{hackathon.eligibility || "Not specified"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Team size</dt>
              <dd>{teamSize}</dd>
            </div>
            <div>
              <dt className="font-semibold">Location</dt>
              <dd>{hackathon.location || "Not specified"}</dd>
            </div>
            <div>
              <dt className="font-semibold">Prize pool</dt>
              <dd>{hackathon.prize_pool || "Not specified"}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"
            >
              Sign up to register
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-white/30 px-5 py-3 font-semibold hover:bg-white/10"
            >
              Login
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function HackathonDetailsPage() {
  return (
    <Suspense
      fallback={
        <p className="px-4 py-12 text-center text-white/70">
          Loading details...
        </p>
      }
    >
      <HackathonDetails />
    </Suspense>
  );
}
