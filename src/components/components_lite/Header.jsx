import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchjobHandler = () => {
    if (!query.trim()) return;
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchjobHandler();
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-purple-50 via-white to-indigo-50 py-24 overflow-hidden">
      
      {/* Glow Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-200 opacity-20 blur-3xl rounded-full"></div>

      <div className="relative max-w-6xl mx-auto px-4 text-center flex flex-col items-center gap-8">
        
        {/* Premium Badge */}
        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-purple-200 text-purple-700 font-medium shadow-md">
          <PiBuildingOfficeBold className="text-purple-600 text-xl" />
          Pakistan’s Growing Job Portal
        </span>

        {/* Hero Heading */}
        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-gray-900">
          Search, Apply & Land Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
            Dream Job
          </span>
        </h2>

        {/* Subtext */}
        <p className="text-gray-600 max-w-2xl text-base md:text-lg">
          Discover top opportunities across Pakistan. Apply easily, connect with
          companies, and accelerate your career growth with confidence.
        </p>

        {/* Search Box */}
        <div className="flex w-full max-w-2xl bg-white shadow-xl border border-gray-200 rounded-full overflow-hidden mt-4 transition-all focus-within:ring-2 focus-within:ring-purple-400">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search jobs, skills, companies..."
            className="flex-1 px-6 py-4 outline-none text-gray-700 rounded-l-full"
          />

          <Button
            onClick={searchjobHandler}
            className="bg-purple-600 hover:bg-purple-700 px-8 rounded-r-full flex items-center justify-center transition-all duration-300"
          >
            <Search className="h-5 w-5 text-white" />
          </Button>
        </div>

      </div>
    </div>
  );
};

export default Header;