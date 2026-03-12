import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function PropRent() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/properties/");
      const data = await response.json();
      // ✅ filter only rent or rented properties
      const rent = data.filter(
        (p) =>
          p.status.toLowerCase() === "rent" ||
          p.status.toLowerCase() === "rented"
      );
      setProperties(rent);
    } catch (error) {
      console.error("Error fetching properties:", error);
    }
  };

  return (
    <div className="bg-gray-100 py-20 px-12">
      {/* text */}
      <div className="text-center mb-14">
        <p className="text-xs text-gray-500">NEW PROPERTIES</p>
        <h2 className="text-4xl font-semibold mt-2">Homes For Rent</h2>
      </div>

      {/* cards container */}
      <div className="flex flex-wrap justify-center gap-10">
        {properties.slice(0, 4).map((property) => (
          <div key={property.id} className="bg-white shadow-md w-[360px]">
            <div className="relative">
              <img
                src={`http://127.0.0.1:8000${property.image}`}
                alt={property.title}
                className="w-full h-64 object-cover"
              />
              <Link
                to="/rent"
                className="absolute bottom-0 left-0 bg-red-600 px-4 py-1 text-white"
              >
                {property.status.toLowerCase() === "rented"
                  ? "RENTED"
                  : "RENT"}
              </Link>
            </div>
            <div className="p-7">
              <h3 className="text-xl font-semibold">{property.title}</h3>
              <p className="text-gray-500 text-sm">{property.location}</p>
              <p className="text-lg mt-3 font-medium">KES {property.price}</p>
              <hr className="my-6" />

              <div className="flex justify-between text-sm text-gray-600 text-center">
                <div>
                  <p>Beds</p>
                  <p className="font-semibold text-black">{property.bedrooms}</p>
                </div>
                <div>
                  <p>Baths</p>
                  <p className="font-semibold text-black">{property.bathrooms}</p>
                </div>
                <div>
                  <p>Status</p>
                  <p className="font-semibold text-black">{property.status}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center my-10">
        <Link
          to="/properties"
          className="bg-red-600 px-5 py-3 font-semibold text-white"
        >
          View More
        </Link>
      </div>
    </div>
  );
}
