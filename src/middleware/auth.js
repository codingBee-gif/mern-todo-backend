import jwt from "jsonwebtoken";

// this function checks the Authorization header for a valid token
export function auth(req, res, next) {
  // header format: "Bearer <token>"
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) return res.status(401).json({ message: "No token" });

  try {
    // verify token with secret key
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // put user id from token into req.userId
    req.userId = payload.userId;
    next(); // go to next handler
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}
