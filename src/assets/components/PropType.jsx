import { Link } from "react-router-dom";
import buy from "../../assets/images/buy.jpg";
import rent from "../../assets/images/rent.jpg";

export default function PropType() {
  return (
    <div className=" w-full mt-20 py-20 px-4 bg-gray-100">
      <h2 className="text-center text-medium text-gray-600 tracking-[0.4em] mb-10">
        WHAT ARE YOU LOOKING FOR?
      </h2>
      <div className="flex flex-col md:flex-row">
        {/* buy */}
        <Link
          to="/properties/"
          className="relative group flex-1 h-[350px] flex items-center justify-center"
        >
          <img
            src={buy}
            alt="buy home"
            className="absolute w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900/80 group-hover:bg-blue-900/60 transition duration-300"></div>
          <h1 className="relative text-white text-5xl font-bold">Buy</h1>
        </Link>

        {/* rent */}
        <Link
          to="/properties/"
          className="relative group flex-1 h-[350px] flex items-center justify-center"
        >
          <img
            src={rent}
            alt="rent home"
            className="absolute w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-red-900/80 group-hover:bg-red-900/60 transition duration-300"></div>
          <h1 className="relative text-white text-5xl font-bold">Rent</h1>
        </Link>
      </div>
    </div>
  );
}
