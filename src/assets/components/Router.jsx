import { Route, Routes } from "react-router-dom";
import Home from "../../pages/Home";
import Layout from "../../pages/Layout";
import Login from "../../pages/Login";
import Register from "../../pages/Register";
import Rent from "../../pages/Rent";
import Buy from "../../pages/Buy";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/" element={<Layout />}>
        {/* <Route path="/property/:id" element={<PropertyDetail />} /> */}
        <Route path="buy" element={<Buy />} />
        <Route path="rent" element={<Rent />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* <Route path="/dashboard" element={<Dashboard />} /> */}

      {/* <Route path="/about" element={<About />} /> */}
    </Routes>
  );
}
