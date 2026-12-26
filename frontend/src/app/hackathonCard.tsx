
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
    <div className={` rounded-xl
    bg-white/10
    backdrop-blur-lg
    border border-white/20
    shadow-lg
    p-4 w-full max-w-sm
    animate-float
    hover:scale-105
    transition-transform duration-300
    ${className}`}>

      {/* Image */}
      <img
        className="w-full h-48 object-cover rounded-lg"
        src={image}
        alt={title}
      />

      {/* Hackathon Name */}
      <b className="block text-xl font-bold mt-3">
        {title}
      </b>

      {/* Tracks */}
      <div className="flex flex-wrap gap-2 mt-3">
        {tracks.map((track, index) => (
          <p
            key={index}
            className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
          >
            {track}
          </p>
        ))}
      </div>

      {/* Dates */}
      <div className="mt-4 space-y-2 text-sm">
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
      <div className="mt-5 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg cursor-pointer">
        <p className="font-semibold">
          Register/Login
        </p>
      </div>

    </div>
  );
}

export default HackathonCard;
