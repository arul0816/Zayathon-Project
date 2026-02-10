// middleware/userAuth.js
import jwt from "jsonwebtoken";

const userAuth = (req, res, next) => {
  try {
    console.log("🔒 Auth Middleware Reached");
    console.log("Headers Cookie:", req.headers.cookie);

    const token = req.cookies.token;
    if (!token) {
      console.log("❌ No token in cookies");
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token verified for user:", decoded.id);
    req.userId = decoded.id; // ✅ pass userId to next
    next();
  } catch (error) {
    console.log("❌ Auth Error:", error.message);
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
};

export default userAuth;