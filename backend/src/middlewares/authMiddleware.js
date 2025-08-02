const passport = require("passport");

// This will set req.user automatically based on the JWT
const protect = passport.authenticate("jwt", { session: false });

module.exports = { protect };
