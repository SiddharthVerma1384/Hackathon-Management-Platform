import Container from "@/components/container/Container";

interface RegCardProps {
  eligible:string,
  size: string,
  location:string,
  prize:string
}

function RegCard({
  eligible,
  size,
  location,
  prize,
}: RegCardProps) {

  return (
    <Container className="w-full px-4 sm:px-6 lg:px-10 pb-8 grid grid-cols-1 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        <div>
            <p>
                <b> Eligibility </b> {eligible}
            </p>
            <p> 
                <b> Team Size: </b> {size}
            </p>
            <p>
                <b> Location: </b> {location}
            </p>
            <p>
                <b> Prize Pool: </b> {prize}
            </p>
        </div>

        <div className="mt-auto mr-10 flex items-center justify-center min-h-11 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-95 text-white text-center rounded-lg cursor-pointer select-none touch-manipulation transition duration-200">

            <p className="font-semibold text-[clamp(0.875rem,0.82rem+0.25vw,1rem)]">
            Register
            </p>

        </div>

        <div className="mt-auto ml-10 flex items-center justify-center min-h-11 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 active:scale-95 text-white text-center rounded-lg cursor-pointer select-none touch-manipulation transition duration-200">

            <p className="font-semibold text-[clamp(0.875rem,0.82rem+0.25vw,1rem)]">
            Login
            </p>

        </div>
    </Container>
  );
}

export default RegCard;