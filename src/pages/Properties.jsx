import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Properties() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/api/properties/");
      const data = await response.json();
      setProperties(data);
    } catch (error) {
      console.error("Error fetching properties:", error);
    }
  };

  // helper to pick button color
  const getButtonClass = (status) => {
    const s = status.toLowerCase();
    if (s === "available") return "bg-blue-600";
    if (s === "rent" || s === "rented") return "bg-red-600";
    if (s === "sold") return "bg-gray-600";
    return "bg-blue-600"; // fallback
  };

  return (
    <div className="bg-gray-100 py-20 px-12">
      <div className="flex flex-wrap justify-center gap-10">
        {properties.map((property) => (
          <div key={property.id} className="bg-white shadow-md w-[360px]">
            <div className="relative">
              <img
                src={`http://127.0.0.1:8000${property.image}`}
                alt={property.title}
                className="w-full h-64 object-cover"
              />
              <Link
                to="/properties"
                className={`absolute bottom-0 left-0 px-4 py-1 text-white ${getButtonClass(property.status)}`}
              >
                {property.status.toLowerCase() === "available"
                  ? "BUY"
                  : property.status.toUpperCase()}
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
    </div>
  );
}
