import React, { useEffect, useState } from "react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useParams } from "react-router-dom";
import { JOB_API_ENDPOINT, APPLICATION_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setSingleJob } from "@/redux/jobSlice";
import { toast } from "sonner";

const Description = () => {
  const { id: jobId } = useParams();
  const { singleJob } = useSelector((store) => store.job);
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [isApplied, setIsApplied] = useState(false);

  const fetchJob = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${JOB_API_ENDPOINT}/get/${jobId}`, {
        withCredentials: true,
      });
      if (res.data.status) {
        dispatch(setSingleJob(res.data.job));
        setIsApplied(
          res.data.job.applications.some(
            (app) => app.applicant === user?._id
          )
        );
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch job details");
    } finally {
      setLoading(false);
    }
  };

  const applyJobHandler = async () => {
    try {
      const res = await axios.get(
        `${APPLICATION_API_ENDPOINT}/apply/${jobId}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setIsApplied(true);
        const updatedJob = {
          ...singleJob,
          applications: [...singleJob.applications, { applicant: user?._id }],
        };
        dispatch(setSingleJob(updatedJob));
        toast.success(res.data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Application failed");
    }
  };

  useEffect(() => {
    fetchJob();
  }, [jobId, user?._id]);

  if (loading || !singleJob) {
    return <div className="text-center my-10 text-gray-600">Loading...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto my-10 p-6 bg-white rounded-xl shadow-md space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{singleJob.title}</h1>
          <div className="flex flex-wrap gap-2 mt-3">
            <Badge className="text-blue-600 font-semibold bg-blue-50">
              {singleJob.position} Open Positions
            </Badge>
            <Badge className="text-orange-600 font-semibold bg-orange-50">
              {singleJob.salary} LPA
            </Badge>
            <Badge className="text-purple-600 font-semibold bg-purple-50">
              {singleJob.location}
            </Badge>
            <Badge className="text-gray-800 font-semibold bg-gray-100">
              {singleJob.jobType}
            </Badge>
          </div>
        </div>
        <Button
          onClick={isApplied ? null : applyJobHandler}
          disabled={isApplied}
          className={`rounded-lg px-6 py-2 font-semibold ${
            isApplied
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-purple-600 hover:bg-purple-700 text-white"
          }`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </Button>
      </div>

      {/* Description */}
      <div className="border-b border-gray-200 pb-4">
        <h2 className="font-semibold text-lg mb-2 text-gray-800">Job Description</h2>
        <p className="text-gray-600">{singleJob.description}</p>
      </div>

      {/* Job Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
        <div>
          <p className="font-bold">Role: <span className="font-normal">{singleJob.position}</span></p>
          <p className="font-bold">Location: <span className="font-normal">{singleJob.location}</span></p>
          <p className="font-bold">Salary: <span className="font-normal">{singleJob.salary} LPA</span></p>
          <p className="font-bold">Experience: <span className="font-normal">{singleJob.experienceLevel} Years</span></p>
        </div>
        <div>
          <p className="font-bold">Job Type: <span className="font-normal">{singleJob.jobType}</span></p>
          <p className="font-bold">Total Applicants: <span className="font-normal">{singleJob.applications?.length}</span></p>
          <p className="font-bold">Post Date: <span className="font-normal">{singleJob.createdAt.split("T")[0]}</span></p>
        </div>
      </div>
    </div>
  );
};

export default Description;