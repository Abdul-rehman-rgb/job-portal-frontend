import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { LogOut, User2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { setUser } from "@/redux/authSlice";
import { USER_API_ENDPOINT } from "@/utils/data";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_ENDPOINT}/logout`, {
        withCredentials: true,
      });
      if (res?.data?.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error("Error logging out. Please try again.");
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
      <div className="flex items-center justify-between mx-auto max-w-7xl px-6 h-16">
        
        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-wide">
          <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Job
          </span>{" "}
          <span className="text-orange-500">Portal</span>
        </h1>

        {/* Right Section */}
        <div className="flex items-center gap-8">
          
          {/* Nav Links */}
          <ul className="flex font-medium items-center gap-6 text-gray-700">
            {user && user.role === "Recruiter" ? (
              <>
                <li>
                  <Link
                    to="/admin/companies"
                    className={`hover:text-purple-600 transition ${
                      isActive("/admin/companies") && "text-purple-600 font-semibold"
                    }`}
                  >
                    Companies
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/jobs"
                    className={`hover:text-purple-600 transition ${
                      isActive("/admin/jobs") && "text-purple-600 font-semibold"
                    }`}
                  >
                    Jobs
                  </Link>
                </li>
              </>
            ) : (
              <>
                {["/Home", "/Browse", "/Jobs", "/Creator"].map((path, i) => {
                  const names = ["Home", "Browse", "Jobs", "About"];
                  return (
                    <li key={i}>
                      <Link
                        to={path}
                        className={`hover:text-purple-600 transition ${
                          isActive(path) && "text-purple-600 font-semibold"
                        }`}
                      >
                        {names[i]}
                      </Link>
                    </li>
                  );
                })}
              </>
            )}
          </ul>

          {/* Auth Section */}
          {!user ? (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="outline" className="rounded-full px-5">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button className="rounded-full px-5 bg-purple-600 hover:bg-purple-700">
                  Register
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer ring-2 ring-purple-500 hover:scale-105 transition">
                  <AvatarImage src={user?.profile?.profilePhoto} />
                </Avatar>
              </PopoverTrigger>

              <PopoverContent className="w-80 rounded-xl shadow-xl p-5">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={user?.profile?.profilePhoto} />
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {user?.fullname}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {user?.profile?.bio}
                    </p>
                  </div>
                </div>

                <div className="border-t my-4"></div>

                <div className="flex flex-col gap-2 text-gray-700">
                  {user.role === "Student" && (
                    <Link to="/Profile">
                      <Button
                        variant="ghost"
                        className="w-full justify-start gap-2 hover:bg-purple-50"
                      >
                        <User2 size={18} />
                        Profile
                      </Button>
                    </Link>
                  )}

                  <Button
                    onClick={logoutHandler}
                    variant="ghost"
                    className="w-full justify-start gap-2 text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Logout
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;