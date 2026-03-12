import { Link } from "react-router-dom";
import heroImage from "../../assets/images/pexels-rdne-8293778.jpg";

export default function Hero() {
  return (
    <section
      
  className="relative bg-cover bg-center h-[85vh] flex flex-col justify-center text-white text-center"
  style={{ backgroundImage: `url(${heroImage})` }}
>
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-4">
        <h1 className="text-4xl md:text-5xl font-bold">
          Find Your Perfect Home in Nairobi
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
          Fast, personalized, and stress-free house hunting. Explore properties
          across Nairobi with ease.
        </p>
        <Link
          to="/login"
          className="mt-6 mx-auto bg-white text-blue-600 px-6 py-2 rounded font-semibold hover:bg-gray-100 cursor-pointer inline-block"
        >
          Get Started
        </Link>
      </div>
    </section>
  );
}
