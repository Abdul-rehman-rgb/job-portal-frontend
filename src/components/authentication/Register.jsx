import React, { useEffect, useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";

const Register = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "",
    phoneNumber: "",
    cnic: "",
    file: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const ChangeFilehandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(input).forEach((key) => {
      if (input[key]) formData.append(key === "cnic" ? "cnic" : key, input[key]);
    });

    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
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
        <form
          onSubmit={submitHandler}
          className="w-full md:w-2/5 bg-white rounded-2xl shadow-xl p-8 space-y-6"
        >
          <h1 className="text-center text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600">
            Create Account
          </h1>

          {/* Name & Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Fullname</Label>
              <Input
                type="text"
                name="fullname"
                value={input.fullname}
                onChange={changeEventHandler}
                placeholder="Abdul Rehman"
                className="focus:ring-purple-500 focus:border-purple-500"
                required
              />
            </div>
            <div className="space-y-1">
              <Label>Email</Label>
              <Input
                type="email"
                name="email"
                value={input.email}
                onChange={changeEventHandler}
                placeholder="man@gmail.com"
                className="focus:ring-purple-500 focus:border-purple-500"
                required
              />
            </div>
          </div>

          {/* Phone & CNIC */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="space-y-1">
              <Label>Phone Number</Label>
              <Input
                type="tel"
                name="phoneNumber"
                value={input.phoneNumber}
                onChange={changeEventHandler}
                placeholder="03112036525"
                className="focus:ring-purple-500 focus:border-purple-500"
                required
              />
            </div>
            <div className="space-y-1">
              <Label>CNIC Number</Label>
              <Input
                type="text"
                name="cnic"
                value={input.cnic}
                onChange={changeEventHandler}
                placeholder="42101XXXXXXX1"
                className="focus:ring-purple-500 focus:border-purple-500"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1 mt-2">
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
          <div className="mt-4">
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

          {/* File Upload */}
          <div className="space-y-2 mt-4">
            <Label>Profile Photo</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={ChangeFilehandler}
              className="cursor-pointer border-dashed border-2 border-gray-300 rounded-lg p-2 hover:border-purple-500 transition"
            />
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
              Register
            </button>
          )}

          <p className="text-center text-gray-500 text-sm mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-purple-600 font-medium hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;