import React from "react";
import JobCards from "./JobCards";
import { useSelector } from "react-redux";

const LatestJobs = () => {
  const allJobs = useSelector((state) => state.jobs?.allJobs || []);

  return (
    <section className="max-w-7xl mx-auto my-20 px-4">
      
      {/* Section Heading */}
      <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-center md:text-left">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          Latest & Top
        </span>{" "}
        Job Openings
      </h2>

      {/* Job Cards Grid */}
      {allJobs.length === 0 ? (
        <p className="text-gray-500 text-center my-10">No Jobs Available</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allJobs.slice(0, 6).map((job) =>
            job?._id ? (
              <JobCards key={job._id} job={job} />
            ) : (
              <span key={Math.random()} className="text-red-500">
                Invalid Job Data
              </span>
            )
          )}
        </div>
      )}
    </section>
  );
};

export default LatestJobs;