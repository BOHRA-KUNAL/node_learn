const jwt = require("jsonwebtoken");

async function authenticate(req, res, next) {
  try {
    // Check if the request has an Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Extract the token from the header
    const token = authHeader.split(" ")[1];

    // Verify the token (assuming you have a function to do this)
    const user =  jwt.decode(token);
    if (!user) {
      return res.status(401).json({ message: "Invalid token" });
    }

    // Attach user information to the request object
    req.user = user;

    // Call the next middleware or route handler
    next();
  } catch (error) {
    console.error("Authentication error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}


function authorize(...roles) {
  return async (req, res, next) => {
    if (!req.user) {
      return res.status(401).send({
        success: false,
        message: "Please Login to access this resource",
        data: {},
        err: {},
      });
    }

    if (roles.includes(req.user?.role)) {
      next();
    } else {
      return res.status(403).send({
        success: false,
        message: "You Don't have permission to access this resource",
      });
    }
  };
}


module.exports = {authenticate, authorize};