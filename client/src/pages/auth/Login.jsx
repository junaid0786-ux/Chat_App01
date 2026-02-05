import React, { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, LogIn } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../config/Api";
import { useAuth } from "../../context/AuthContext";
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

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
      const res = await api.post("/auth/login", formData);

      toast.success(res.data.message || "Welcome back!");
      setAuth(res.data.user);
      navigate("/");
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Login failed";
      toast.error(errorMessage);
      console.error("Login Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-base-200 flex items-center justify-center p-4 transition-colors duration-300">
      <div className="card w-full max-w-sm bg-base-100 shadow-xl border border-base-content/10">
        <div className="card-body gap-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold flex items-center justify-center gap-2">
              <LogIn className="w-6 h-6 text-primary" /> Log In
            </h2>
            <p className="text-sm text-base-content/70 mt-1">
              Welcome back to Chat App
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="form-control w-full">
              <label className="label pt-0">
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
                  className="input input-bordered w-full pl-12 h-12 bg-base-200/40 focus:bg-base-100 focus:ring-2 focus:ring-primary/20 transition-all"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-control w-full">
              <label className="label pt-0">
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
                  placeholder="Enter your password"
                  className="input input-bordered w-full pl-12 pr-12 h-12 bg-base-200/40 focus:bg-base-100 focus:ring-2 focus:ring-primary/20 transition-all"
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
              className="btn btn-primary w-full mt-4 h-12 text-lg font-medium shadow-md"
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                "Log In"
              )}
            </button>
          </form>
          <div>
            <div>
              <div className="divider">OR</div>
            </div>
            <div>
              <button
                onClick={() => toast.error("Google Login not implemented yet")}
                className="btn btn-outline btn-secondary w-full mt-2 h-11 flex items-center justify-center gap-4"
              >
              <FcGoogle className="w-6 h-6" />
                Continue with Google
              </button>
            </div>
          </div>

          <div className="flex justify-between items-center text-sm mt-2">
            <Link
              to="#"
              className="link link-hover text-base-content/70 hover:text-primary transition-colors"
            >
              Forgot password?
            </Link>
            <Link
              to="/register"
              className="link link-hover font-bold text-primary transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
