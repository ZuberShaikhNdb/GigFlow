import { useState } from "react";
import { useDispatch } from "react-redux";
import { createGig } from "../features/gigs/gigSlice";
import { useNavigate } from "react-router-dom";

export default function PostGig() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await dispatch(createGig({ title, description, budget }));
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Post a New Gig
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Describe your work and get bids from freelancers
        </p>

        <form onSubmit={submit} className="space-y-5">
          
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Gig Title
            </label>
            <input
              type="text"
              required
              className="w-full border rounded-lg px-4 py-2 
                         focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g. Build a React website"
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Description
            </label>
            <textarea
              required
              rows="4"
              className="w-full border rounded-lg px-4 py-2 
                         focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="Describe the project requirements in detail..."
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Budget (₹)
            </label>
            <input
              type="number"
              required
              className="w-full border rounded-lg px-4 py-2 
                         focus:outline-none focus:ring-2 focus:ring-green-400"
              placeholder="e.g. 5000"
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg 
                       font-semibold hover:bg-green-700 transition"
          >
            Post Gig
          </button>
        </form>
      </div>
    </div>
  );
}
