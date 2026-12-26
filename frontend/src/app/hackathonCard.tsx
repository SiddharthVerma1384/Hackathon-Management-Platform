interface HackathonCardProps {
  title: string;
  image: string;
  tracks: string[];
  registrationEnds: string;
  startDate: string;
  endDate: string;
  className?: string;
}

function HackathonCard({
  title,
  image,
  tracks,
  registrationEnds,
  startDate,
  endDate,
  className = "",
}: HackathonCardProps) {

  return (
    <div className={`w-full min-w-0 h-full animate-float ${className}`}>
    <div
      className={`
        flex flex-col h-full
        w-full min-w-0
        rounded-xl
        bg-white/10
        backdrop-blur-lg
        border border-white/20
        shadow-lg
        p-3 lg:p-4
        hover:scale-[1.02]
        active:scale-[1.02]
        transition duration-300
      `}
    >

      {/* Image */}
      <img
        className="w-full aspect-video object-cover rounded-lg"
        src={image}
        alt={title}
      />

      {/* Hackathon Name */}
      <b className="block text-[clamp(1.0625rem,0.95rem+0.4vw,1.25rem)] leading-snug font-bold mt-3 break-words">
        {title}
      </b>

      {/* Tracks */}
      <div className="flex flex-wrap gap-2 mt-2 sm:mt-3">

        {tracks.map((track, index) => (
          <p
            key={index}
            className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-[clamp(0.75rem,0.72rem+0.15vw,0.875rem)] font-medium"
          >
            {track}
          </p>
        ))}

      </div>

      {/* Dates */}
      <div className="mt-3 sm:mt-4 mb-4 space-y-1.5 text-[clamp(0.8125rem,0.77rem+0.2vw,0.9375rem)] leading-relaxed">

        <p>
          <b>Registration Ends:</b> {registrationEnds}
        </p>

        <p>
          <b>Start Date:</b> {startDate}
        </p>

        <p>
          <b>End Date:</b> {endDate}
        </p>

      </div>

      {/* Register/Login */}
      <div className="mt-auto flex items-center justify-center min-h-11 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-95 text-white text-center rounded-lg cursor-pointer select-none touch-manipulation transition duration-200">

        <p className="font-semibold text-[clamp(0.875rem,0.82rem+0.25vw,1rem)]">
          Register
        </p>

      </div>

    </div>
    </div>
  );
}

export default HackathonCard;