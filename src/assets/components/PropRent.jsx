import house1 from "../../../public/images/house1.jpeg";
import { Link } from "react-router-dom";

export default function PropRent() {
  return (
    <div className=" bg-gray-100 py-20 px-12">
      {/* text */}
      <div className="text-center mb-14">
        <p className="text-xs text-gray-500">NEW PROPERTIES</p>
        <h2 className="text-4xl font-semibold mt-2">Homes For Rent</h2>
      </div>

      {/* cards container */}
      <div className="flex flex-wrap justify-center gap-10 ">
        {/* card 1 */}
        <div className=" bg-white shadow-md w-[360px]">
          <div className="relative">
            <img
              src={house1}
              alt="house1"
              className="w-full h-64 object-cover"
            />
            <Link
              to="/rent"
              className="absolute bottom-4 left-4 bg-red-600 px-4 py-1 text-white"
            >
              Rent
            </Link>
          </div>
          <div className="p-7">
            <h3 className="text-xl font-semibold">Riverside Apartments</h3>
            <p className="text-gray-500 text-sm">Westlands, Nairobi</p>
            <p className="text-lg mt-3 font-medium">Ksh 120,000 / month</p>
            <hr className="my-6" />

            <div className=" flex justify-between text-sm text-gray-600 text-center">
              <div>
                <p>Beds</p>
                <p className="font-semibold text-black">4</p>
              </div>
              <div>
                <p>Baths</p>
                <p className="font-semibold text-black">3</p>
              </div>
              <div>
                <p>Levels</p>
                <p className="font-semibold text-black">2</p>
              </div>
              <div>
                <p>sqrf</p>
                <p className="font-semibold text-black">1300</p>
              </div>
            </div>
          </div>
        </div>

        {/* card 2 */}
        <div className=" bg-white shadow-md w-[360px]">
          <div className="relative">
            <img
              src={house1}
              alt="house1"
              className="w-full h-64 object-cover"
            />
            <Link
              to="/rent"
              className="absolute bottom-4 left-4 bg-red-600 px-4 py-1 text-white"
            >
              Rent
            </Link>
          </div>
          <div className="p-7">
            <h3 className="text-xl font-semibold">Kileleshwa Heights</h3>
            <p className="text-gray-500 text-sm">Kileleshwa, Nairobi</p>
            <p className="text-lg mt-3 font-medium">60,000 / month</p>
            <hr className="my-6" />

            <div className=" flex justify-between text-sm text-gray-600 text-center">
              <div>
                <p>Beds</p>
                <p className="font-semibold text-black">4</p>
              </div>
              <div>
                <p>Baths</p>
                <p className="font-semibold text-black">3</p>
              </div>
              <div>
                <p>Levels</p>
                <p className="font-semibold text-black">2</p>
              </div>
              <div>
                <p>sqrf</p>
                <p className="font-semibold text-black">1800</p>
              </div>
            </div>
          </div>
        </div>

        {/* card 2 */}
        <div className=" bg-white shadow-md w-[360px]">
          <div className="relative">
            <img
              src={house1}
              alt="house1"
              className="w-full h-64 object-cover"
            />
            <Link
              to="/rent"
              className="absolute bottom-4 left-4 bg-red-600 px-4 py-1 text-white"
            >
              Rent
            </Link>
          </div>
          <div className="p-7">
            <h3 className="text-xl font-semibold">Kilimani Modern Flats</h3>
            <p className="text-gray-500 text-sm">Kilimani, Nairobi</p>
            <p className="text-lg mt-3 font-medium">Ksh 80,000 / month</p>
            <hr className="my-6" />

            <div className=" flex justify-between text-sm text-gray-600 text-center">
              <div>
                <p>Beds</p>
                <p className="font-semibold text-black">4</p>
              </div>
              <div>
                <p>Baths</p>
                <p className="font-semibold text-black">3</p>
              </div>
              <div>
                <p>Levels</p>
                <p className="font-semibold text-black">2</p>
              </div>
              <div>
                <p>sqrf</p>
                <p className="font-semibold text-black">1800</p>
              </div>
            </div>
          </div>
        </div>

        {/* card 2 */}
        <div className=" bg-white shadow-md w-[360px]">
          <div className="relative">
            <img
              src={house1}
              alt="house1"
              className="w-full h-64 object-cover"
            />
            <Link
              to="/rent"
              className="absolute bottom-4 left-4 bg-red-600 px-4 py-1 text-white"
            >
              Rent
            </Link>
          </div>
          <div className="p-7">
            <h3 className="text-xl font-semibold">Upper Hill Residence</h3>
            <p className="text-gray-500 text-sm">Upper Hill, Nairobi</p>
            <p className="text-lg mt-3 font-medium">Ksh 150,000 / month</p>
            <hr className="my-6" />

            <div className=" flex justify-between text-sm text-gray-600 text-center">
              <div>
                <p>Beds</p>
                <p className="font-semibold text-black">4</p>
              </div>
              <div>
                <p>Baths</p>
                <p className="font-semibold text-black">3</p>
              </div>
              <div>
                <p>Levels</p>
                <p className="font-semibold text-black">2</p>
              </div>
              <div>
                <p>sqrf</p>
                <p className="font-semibold text-black">1800</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center my-10 ">
        <Link
          to="/rent"
          className=" bg-red-600 px-5 py-3 font-semibold text-white"
        >
          View More
        </Link>
      </div>
    </div>
  );
}
