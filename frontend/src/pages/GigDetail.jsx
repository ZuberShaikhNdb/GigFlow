import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

export default function GigDetail() {
  const { id } = useParams();
  const [gig, setGig] = useState(null);
  const [message, setMessage] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    api.get(`/gigs?search=`).then((res) => {
      const found = res.data.find((g) => g._id === id);
      setGig(found);
    });
  }, [id]);

  const submitBid = async () => {
    await api.post("/bids", {
      gigId: id,
      message,
      price,
    });
    alert("Bid submitted successfully ✅");
    setMessage("");
    setPrice("");
  };

  if (!gig)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-500">Loading gig details...</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        
        {/* Gig Info */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {gig.title}
        </h1>
        <p className="text-gray-600 mb-4">
          {gig.description}
        </p>

        <div className="flex items-center justify-between mb-8">
          <span className="text-lg font-semibold text-green-600">
            Budget: ₹{gig.budget}
          </span>
          <span className="px-4 py-1 text-sm bg-green-100 text-green-700 rounded-full">
            Open for Bids
          </span>
        </div>

        {/* Divider */}
        <hr className="mb-6" />

        {/* Bid Section */}
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Submit Your Bid
        </h2>

        <div className="space-y-4">
          <textarea
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            rows="4"
            placeholder="Write your proposal message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <input
            type="number"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Your bid price (₹)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <button
            onClick={submitBid}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold 
                       hover:bg-green-700 transition"
          >
            Submit Bid
          </button>
        </div>
      </div>
    </div>
  );
}
