import Gig from "../models/Gig.js";

// 🔹 CREATE GIG
export const createGig = async (req, res) => {
  try {
    const { title, description, budget } = req.body;

    if (!title || !description || !budget) {
      return res.status(400).json({ message: "All fields required" });
    }

    const gig = await Gig.create({
      title,
      description,
      budget,
      ownerId: req.user.id,
    });

    res.status(201).json(gig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔹 GET ALL OPEN GIGS + SEARCH
export const getGigs = async (req, res) => {
  try {
    const { search } = req.query;

    const filter = {
      status: "open",
      ...(search && {
        title: { $regex: search, $options: "i" },
      }),
    };

    const gigs = await Gig.find(filter).sort({ createdAt: -1 });
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
