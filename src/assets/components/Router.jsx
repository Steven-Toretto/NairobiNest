import { Route, Routes } from "react-router-dom";
import Home from "../../pages/Home";
import Layout from "../../pages/Layout";
import Login from "../../pages/Login";
import Register from "../../pages/Register";
import Rent from "../../pages/Rent";
import Buy from "../../pages/Buy";
import Properties from "../../pages/Properties";
import About from "../../pages/About";
import Dashboard from "../../pages/Dashboard";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/" element={<Layout />}>
        <Route path="/properties" element={<Properties />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/property/:id" element={<PropertyDetail />} /> */}
        <Route path="/buy" element={<Buy />} />
        <Route path="/rent" element={<Rent />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>

      {/* <Route path="/about" element={<About />} /> */}
    </Routes>
  );
}
