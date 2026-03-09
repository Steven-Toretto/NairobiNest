import house0 from "../../../public/images/house0.jpeg";
import house2 from "../../../public/images/house2.jpeg";
import house3 from "../../../public/images/house3.jpeg";
import house4 from "../../../public/images/house4.jpeg";



import { Link } from "react-router-dom";

export default function PropBuy() {
  return (
    <div className=" bg-gray-100 py-20 px-12">
      {/* text */}
      <div className="text-center mb-14">
        <p className="text-xs text-gray-500">NEW PROPERTIES</p>
        <h2 className="text-4xl font-semibold mt-2">Homes For Sale</h2>
      </div>

      {/* cards container */}
      <div className="flex flex-wrap justify-center gap-10 ">
        {/* card 1 */}
        <div className=" bg-white shadow-md w-[360px]">
          <div className="relative">
            <img
              src={house0}
              alt="house1"
              className="w-full h-64 object-cover"
            />
            <Link
              to="/buy"
              className="absolute bottom-4 left-4 bg-blue-600 px-4 py-1 text-white"
            >
              BUY
            </Link>
          </div>
          <div className="p-7">
            <h3 className="text-xl font-semibold">45 Riverside Drive</h3>
            <p className="text-gray-500 text-sm">Westlands, Nairobi</p>
            <p className="text-lg mt-3 font-medium">Ksh 4,000,000</p>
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
              src={house2}
              alt="house1"
              className="w-full h-64 object-cover"
            />
            <Link
              to="/buy"
              className="absolute bottom-4 left-4 bg-blue-600 px-4 py-1 text-white"
            >
              BUY
            </Link>
          </div>
          <div className="p-7">
            <h3 className="text-xl font-semibold">12 Othaya Road</h3>
            <p className="text-gray-500 text-sm">Kileleshwa, Nairobi</p>
            <p className="text-lg mt-3 font-medium">Ksh 4,000,000</p>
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
              src={house3}
              alt="house1"
              className="w-full h-64 object-cover"
            />
            <Link
              to="/buy"
              className="absolute bottom-4 left-4 bg-blue-600 px-4 py-1 text-white"
            >
              BUY
            </Link>
          </div>
          <div className="p-7">
            <h3 className="text-xl font-semibold">88 Ngong Road</h3>
            <p className="text-gray-500 text-sm">Kilimani, Nairobi</p>
            <p className="text-lg mt-3 font-medium">Ksh 4,000,000</p>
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
              src={house4}
              alt="house1"
              className="w-full h-64 object-cover"
            />
            <Link
              to="/buy"
              className="absolute bottom-4 left-4 bg-blue-600 px-4 py-1 text-white"
            >
              BUY
            </Link>
          </div>
          <div className="p-7">
            <h3 className="text-xl font-semibold">5 Dennis Pritt Road</h3>
            <p className="text-gray-500 text-sm">Upper Hill, Nairobi</p>
            <p className="text-lg mt-3 font-medium">Ksh 4,000,000</p>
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
          to="/buy"
          className=" bg-blue-600 px-5 py-3 font-semibold text-white"
        >
          View More
        </Link>
      </div>
    </div>
  );
}
