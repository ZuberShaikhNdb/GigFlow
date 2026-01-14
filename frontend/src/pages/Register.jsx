import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await dispatch(registerUser({ name, email, password }));
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-green-500 via-emerald-400 to-teal-500 opacity-30"></div>
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-green-400 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-3xl opacity-30"></div>

      {/* Register Card */}
      <form
        onSubmit={submit}
        className="relative z-10 w-full max-w-md rounded-3xl 
                   bg-white/10 backdrop-blur-xl border border-white/20 
                   shadow-2xl p-10 text-white"
      >
        <h2 className="text-4xl font-bold text-center mb-2">
          Create Account
        </h2>
        <p className="text-center text-white/70 mb-8">
          Join GigFlow and start posting gigs
        </p>

        {/* Name */}
        <div className="relative mb-6">
          <input
            type="text"
            required
            onChange={(e) => setName(e.target.value)}
            className="peer w-full bg-transparent border border-white/30 
                       rounded-xl px-4 py-3 text-white placeholder-transparent
                       focus:outline-none focus:border-green-400"
            placeholder="Name"
          />
          <label
            className="absolute left-4 top-3 text-white/60 text-sm
                       transition-all peer-placeholder-shown:top-3.5
                       peer-placeholder-shown:text-base
                       peer-focus:-top-2 peer-focus:text-sm
                       peer-focus:text-green-300 bg-black px-1"
          >
            Name
          </label>
        </div>

        {/* Email */}
        <div className="relative mb-6">
          <input
            type="email"
            required
            onChange={(e) => setEmail(e.target.value)}
            className="peer w-full bg-transparent border border-white/30 
                       rounded-xl px-4 py-3 text-white placeholder-transparent
                       focus:outline-none focus:border-green-400"
            placeholder="Email"
          />
          <label
            className="absolute left-4 top-3 text-white/60 text-sm
                       transition-all peer-placeholder-shown:top-3.5
                       peer-placeholder-shown:text-base
                       peer-focus:-top-2 peer-focus:text-sm
                       peer-focus:text-green-300 bg-black px-1"
          >
            Email
          </label>
        </div>

        {/* Password */}
        <div className="relative mb-8">
          <input
            type="password"
            required
            onChange={(e) => setPassword(e.target.value)}
            className="peer w-full bg-transparent border border-white/30 
                       rounded-xl px-4 py-3 text-white placeholder-transparent
                       focus:outline-none focus:border-green-400"
            placeholder="Password"
          />
          <label
            className="absolute left-4 top-3 text-white/60 text-sm
                       transition-all peer-placeholder-shown:top-3.5
                       peer-placeholder-shown:text-base
                       peer-focus:-top-2 peer-focus:text-sm
                       peer-focus:text-green-300 bg-black px-1"
          >
            Password
          </label>
        </div>

        {/* Button */}
        <button
          className="w-full py-3 rounded-xl font-semibold text-black
                     bg-gradient-to-r from-green-400 to-emerald-500
                     hover:from-green-300 hover:to-emerald-400
                     transition-all duration-300
                     shadow-lg shadow-green-500/40"
        >
          Register
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-white/60 mt-8">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-green-300 hover:underline cursor-pointer"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
