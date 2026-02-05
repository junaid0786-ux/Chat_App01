import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

export const authUser = async (req, res, next) => {
  try {
    // support token in cookie (Oreo) or Authorization header (Bearer <token> or raw token)

    let token = null;
    if (req.cookies && req.cookies.Oreo) token = req.cookies.Oreo;
    else if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
      token = req.headers.authorization.split(" ")[1];
    } else if (req.headers.authorization) {
      token = req.headers.authorization;
    }

    if (!token) {
      const error = new Error("Not authorized, no token");
      error.statusCode = 401;
      return next(error);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // attach full user document (without password) for downstream handlers
    const user = await User.findById(decoded._id).select("-password");
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      return next(error);
    }

    req.user = user;
    next();
  } catch (error) {
    const err = new Error(
      error.name === "TokenExpiredError" ? "Session expired, please login again" : "Not authorized, token failed"
    );
    err.statusCode = 401;
    next(err);
  }
};
