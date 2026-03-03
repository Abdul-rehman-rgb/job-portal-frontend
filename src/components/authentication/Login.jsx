import React, { useEffect, useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { USER_API_ENDPOINT } from "@/utils/data.js";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";

const Login = () => {
  const [input, setInput] = useState({ email: "", password: "", role: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_ENDPOINT}/login`, input, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex items-center justify-center px-4 py-12">
        <form className="w-full md:w-2/5 bg-white rounded-2xl shadow-xl p-8 space-y-6" onSubmit={submitHandler}>
          <h1 className="text-center text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
            Login
          </h1>

          {/* Email */}
          <div className="space-y-1">
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={input.email}
              onChange={changeEventHandler}
              placeholder="johndoe@gmail.com"
              className="focus:ring-purple-500 focus:border-purple-500"
              required
            />
          </div>

          {/* Password */}
          <div className="space-y-1">
            <Label>Password</Label>
            <Input
              type="password"
              name="password"
              value={input.password}
              onChange={changeEventHandler}
              placeholder="********"
              className="focus:ring-purple-500 focus:border-purple-500"
              required
            />
          </div>

          {/* Role */}
          <div>
            <Label className="mb-2">Select Role</Label>
            <RadioGroup className="flex items-center gap-6">
              {["Student", "Recruiter"].map((role) => (
                <label
                  key={role}
                  className={`flex items-center gap-2 px-3 py-2 border rounded-lg cursor-pointer transition-all
                    ${
                      input.role === role
                        ? "bg-purple-50 border-purple-400 text-purple-600"
                        : "border-gray-300 text-gray-700 hover:border-purple-400"
                    }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={role}
                    checked={input.role === role}
                    onChange={changeEventHandler}
                    className="w-4 h-4 cursor-pointer accent-purple-600"
                    required
                  />
                  {role}
                </label>
              ))}
            </RadioGroup>
          </div>

          {/* Submit */}
          {loading ? (
            <button
              type="button"
              className="w-full py-3 bg-purple-600 text-white rounded-lg flex items-center justify-center gap-2"
              disabled
            >
              <Loader2 className="animate-spin h-5 w-5" />
              Please wait...
            </button>
          ) : (
            <button
              type="submit"
              className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold transition-all"
            >
              Login
            </button>
          )}

          {/* Register Link */}
          <p className="text-center text-gray-500 text-sm mt-4">
            Don't have an account?{" "}
            <Link to="/register" className="text-purple-600 font-medium hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;