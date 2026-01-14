import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchGigs } from "../features/gigs/gigSlice";
import { Link } from "react-router-dom";

export default function Gigs() {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const gigs = useSelector((state) => state.gigs.gigs);

  useEffect(() => {
    dispatch(fetchGigs(search));
  }, [search, dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200">
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Open Gigs
        </h2>

        {/* Search */}
        <input
          className="w-full mb-8 px-4 py-3 rounded-xl border shadow-sm 
                     focus:outline-none focus:ring-2 focus:ring-green-400"
          placeholder="Search gigs by title or keyword..."
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Gig Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gigs.map((gig) => (
            <div
              key={gig._id}
              className="bg-white rounded-2xl shadow-lg p-6 
                         hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {gig.title}
              </h3>

              <p className="text-gray-600 mb-4 line-clamp-3">
                {gig.description}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-green-600 font-bold text-lg">
                  ₹{gig.budget}
                </span>

                <Link
                  to={`/gig/${gig._id}`}
                  className="text-sm font-medium text-white 
                             bg-green-600 px-4 py-2 rounded-lg 
                             hover:bg-green-700 transition"
                >
                  View & Bid
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {gigs.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No gigs found 🚫
          </p>
        )}
      </div>
    </div>
  );
}
