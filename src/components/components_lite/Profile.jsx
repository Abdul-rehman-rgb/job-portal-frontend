import React, { useState } from "react";
import Navbar from "./Navbar";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Contact, Mail, Pen, Download } from "lucide-react";
import { Badge } from "../ui/badge";
import AppliedJob from "./AppliedJob";
import EditProfileModal from "./EditProfileModal";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAllAppliedJobs";

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  const hasResume = user?.profile?.resume;

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* Profile Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl my-8 p-8 shadow-lg hover:shadow-xl transition duration-300">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-6">
            <Avatar className="h-28 w-28 ring-4 ring-purple-100">
              <AvatarImage
                src={user?.profile?.profilePhoto}
                alt={user?.fullname}
              />
            </Avatar>

            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                {user?.fullname}
              </h1>
              <p className="text-gray-600 mt-1">
                {user?.profile?.bio || "No bio added yet."}
              </p>
            </div>
          </div>

          <Button
            onClick={() => setOpen(true)}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Pen size={16} />
            Edit Profile
          </Button>
        </div>

        {/* Contact Info */}
        <div className="my-6 space-y-3 text-gray-700">
          <div className="flex items-center gap-3">
            <Mail size={18} />
            <a
              href={`mailto:${user?.email}`}
              className="hover:text-purple-600 transition"
            >
              {user?.email}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Contact size={18} />
            <a
              href={`tel:${user?.phoneNumber}`}
              className="hover:text-purple-600 transition"
            >
              {user?.phoneNumber}
            </a>
          </div>
        </div>

        {/* Skills Section */}
        <div className="my-6">
          <h2 className="font-semibold text-lg mb-3">Skills</h2>

          <div className="flex flex-wrap gap-2">
            {user?.profile?.skills?.length > 0 ? (
              user.profile.skills.map((skill, index) => (
                <Badge
                  key={index}
                  className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full"
                >
                  {skill}
                </Badge>
              ))
            ) : (
              <span className="text-gray-500">No skills added.</span>
            )}
          </div>
        </div>

        {/* Resume Section */}
        <div className="mt-6">
          <h2 className="font-semibold text-lg mb-2">Resume</h2>

          {hasResume ? (
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={user?.profile?.resume}
              className="inline-flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              <Download size={16} />
              Download {user?.profile?.resumeOriginalName}
            </a>
          ) : (
            <span className="text-gray-500">No Resume Found</span>
          )}
        </div>
      </div>

      {/* Applied Jobs Section */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 shadow-md mb-10">
        <h1 className="text-xl font-bold mb-4">Applied Jobs</h1>
        <AppliedJob />
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;