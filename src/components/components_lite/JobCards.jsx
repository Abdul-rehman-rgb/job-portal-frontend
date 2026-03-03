import React from "react";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";

const JobCards = ({ job }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-5 rounded-xl shadow-md bg-white border border-gray-200 cursor-pointer transform transition-all hover:shadow-2xl hover:scale-105"
    >
      {/* Job Header */}
      <div className="mb-2">
        <h1 className="text-lg font-semibold text-gray-800">{job.name}</h1>
        <p className="text-sm text-gray-500">Pakistan</p>
      </div>

      {/* Job Title & Description */}
      <div className="mb-4">
        <h2 className="font-bold text-lg text-gray-900 mb-1">{job.title}</h2>
        <p className="text-sm text-gray-600 line-clamp-3">
          {job.description}
        </p>
      </div>

      {/* Job Badges */}
      <div className="flex flex-wrap gap-2 mt-3">
        <Badge className="text-blue-600 font-semibold bg-blue-50" variant="ghost">
          {job.position} Open Positions
        </Badge>
        <Badge className="text-orange-600 font-semibold bg-orange-50" variant="ghost">
          {job.salary} LPA
        </Badge>
        <Badge className="text-purple-600 font-semibold bg-purple-50" variant="ghost">
          {job.location}
        </Badge>
        <Badge className="text-gray-800 font-semibold bg-gray-100" variant="ghost">
          {job.jobType}
        </Badge>
      </div>
    </div>
  );
};

export default JobCards;