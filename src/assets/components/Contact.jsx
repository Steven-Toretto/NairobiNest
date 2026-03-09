import { Phone, MapPin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-gray-200 py-16">
      
      <h2 className="text-center tracking-[0.4em] text-gray-600 mb-12">
        YOUR DREAM HOUSE IS ONE STEP AWAY!
      </h2>

      <div className="flex flex-col md:flex-row justify-evenly items-center gap-20">

        
        <div className="text-center">
          <Phone className="mx-auto text-red-500 w-10 h-10 mb-4" />
          <h3 className="text-xl font-semibold">Call Us</h3>
          <p className="text-gray-600 mt-2">Customer Support</p>
          <p className="text-gray-700">+254 712 345 678</p>
        </div>

    
        <div className="text-center">
          <MapPin className="mx-auto text-red-500 w-10 h-10 mb-4" />
          <h3 className="text-xl font-semibold">Find Us</h3>
          <p className="text-gray-600 mt-2">
            Westlands, Waiyaki Way
          </p>
          <p className="text-gray-700">
            Nairobi, Kenya
          </p>
        </div>

        
        <div className="text-center">
          <Mail className="mx-auto text-red-500 w-10 h-10 mb-4" />
          <h3 className="text-xl font-semibold">Email Us</h3>
          <p className="text-gray-600 mt-2">Direct Email</p>
          <p className="text-gray-700">
            support@nairobinest.com
          </p>
        </div>

      </div>
    </div>
  );
}