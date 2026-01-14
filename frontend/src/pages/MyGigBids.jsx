import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function MyGigBids() {
  const { gigId } = useParams();
  const [bids, setBids] = useState([]);

  useEffect(() => {
    api.get(`/bids/${gigId}`).then((res) => setBids(res.data));
  }, [gigId]);

  const hire = async (bidId) => {
    await api.patch(`/bids/${bidId}/hire`);
    setBids((prev) =>
      prev.map((bid) =>
        bid._id === bidId ? { ...bid, status: "hired" } : bid
      )
    );
    alert("Freelancer hired successfully ✅");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Received Bids
        </h1>

        {bids.length === 0 && (
          <p className="text-center text-gray-500">
            No bids yet 🚫
          </p>
        )}

        <div className="space-y-4">
          {bids.map((bid) => (
            <div
              key={bid._id}
              className="border rounded-xl p-6 hover:shadow-md transition"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-lg font-semibold text-gray-800">
                  {bid.freelancerId.name}
                </p>

                {/* Status Badge */}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium
                    ${
                      bid.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : bid.status === "hired"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                >
                  {bid.status.toUpperCase()}
                </span>
              </div>

              <p className="text-gray-600 mb-3">
                {bid.message}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-green-600 font-bold text-lg">
                  ₹{bid.price}
                </span>

                {bid.status === "pending" ? (
                  <button
                    onClick={() => hire(bid._id)}
                    className="bg-green-600 hover:bg-green-700 transition 
                               text-white px-5 py-2 rounded-lg font-medium"
                  >
                    Hire Freelancer
                  </button>
                ) : (
                  <span className="text-sm text-gray-500">
                    Status: {bid.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
