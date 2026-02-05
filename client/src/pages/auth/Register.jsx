import React, { useState, useEffect } from "react";
import { User, Mail, Lock, Eye, EyeOff, UserPlus, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../config/Api";
import { useAuth } from "../../context/AuthContext";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    number: "",
    password: "",
  });

  const navigate = useNavigate();
  const { setAuth } = useAuth();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/register", formData);
      toast.success(res.data.message || "Account created successfully!");
      setAuth(res.data.user);
      navigate("/");
    } catch (error) {
      const errorMessage =
        error.response?.data?.message || "Registration failed";
      toast.error(errorMessage);
      console.error("Register Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-base-200 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="card w-full max-w-sm bg-base-100 shadow-xl border border-base-content/10">
        <div className="card-body gap-5">
          <div className="text-center">
            <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
              Create Account
            </h2>
            <p className="text-sm text-base-content/70 mt-1">
              Get started with your free account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="form-control w-full">
              <label className="label pt-0 pb-1">
                <span className="label-text font-medium text-base-content/80">
                  Full Name
                </span>
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none z-10">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter Your Full Name"
                  className="input input-bordered w-full pl-12 h-11 bg-base-200/40 focus:bg-base-100 focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-control w-full">
              <label className="label pt-0 pb-1">
                <span className="label-text font-medium text-base-content/80">
                  Email
                </span>
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none z-10">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="input input-bordered w-full pl-12 h-11 bg-base-200/40 focus:bg-base-100 focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-control w-full">
              <label className="label pt-0 pb-1">
                <span className="label-text font-medium text-base-content/80">
                  Phone Number
                </span>
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none z-10">
                  <Phone className="w-5 h-5" />
                </div>
                <input
                  type="number"
                  name="number"
                  placeholder="Enter your phone number"
                  className="input input-bordered w-full pl-12 h-11 bg-base-200/40 focus:bg-base-100 focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.number}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-control w-full">
              <label className="label pt-0 pb-1">
                <span className="label-text font-medium text-base-content/80">
                  Password
                </span>
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50 pointer-events-none z-10">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  className="input input-bordered w-full pl-12 pr-12 h-11 bg-base-200/40 focus:bg-base-100 focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-base-content transition-colors cursor-pointer z-10"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              disabled={loading}
              className="btn btn-primary w-full mt-2 h-11 text-lg font-medium shadow-md"
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                "Register"
              )}
            </button>
          </form>

          <div className="text-center text-sm mt-1">
            <span className="text-base-content/70">
              Already have an account?{" "}
            </span>
            <button
              onClick={() => navigate("/login")}
              className="link link-hover font-bold text-primary transition-colors"
            >
              Login here
            </button>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
