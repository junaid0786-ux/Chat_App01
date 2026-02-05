import jwt from "jsonwebtoken";

export const genToken = (user, res) => {
  try {
    const payload = {
      _id: user._id,
      userType: user.userType || "regular",
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.cookie("Oreo", token, {
      maxAge: 24 * 60 * 60 * 1000, // 1 Day
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    console.log("Token generated for user:", user.email);
  } catch (error) {
    console.error("Token generation failed:", error);
  }
};
