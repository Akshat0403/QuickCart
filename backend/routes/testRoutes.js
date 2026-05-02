const express = require("express");
const router = express.Router();
const {
  ClerkExpressRequireAuth,
  clerkClient,
} = require("@clerk/clerk-sdk-node");
const User = require("../models/User");

router.get("/protected", ClerkExpressRequireAuth(), async (req, res) => {
  try {
    const clerkUserId = req.auth.userId;

    let user = await User.findOne({ clerkUserId });

    // If user not in DB → fetch from Clerk
    if (!user) {
      const clerkUser = await clerkClient.users.getUser(clerkUserId);

      user = await User.create({
        clerkUserId: clerkUserId,
        name: clerkUser.firstName + " " + clerkUser.lastName,
        email: clerkUser.emailAddresses[0].emailAddress,
        role: "user",
      });

      console.log("New user created:", user);
    }

    res.json({
      success: true,
      message: "Clerk Authentication Successful",
      user: user,
    });
  } catch (error) {
    console.error("User creation error:", error);

    res.status(500).json({
      success: false,
      message: "Error saving user",
    });
  }
});

module.exports = router;
