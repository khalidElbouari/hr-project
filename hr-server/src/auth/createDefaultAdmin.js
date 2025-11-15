// auth/createDefaultAdmin.js
import bcrypt from "bcryptjs";
import User from "../models/User.js";

const DEFAULT_ADMIN = {
  username: "khalid",
  password: "KHALID"
};

/**
 * Ensure there is always a default admin account available.
 * If the account exists but the password differs, it is reset
 * to the expected default to avoid login issues.
 */
export default async function createDefaultAdmin() {
  try {
    const existingUser = await User.findOne({ username: DEFAULT_ADMIN.username });

    if (!existingUser) {
      const hashedPassword = await bcrypt.hash(DEFAULT_ADMIN.password, 10);
      await User.create({
        username: DEFAULT_ADMIN.username,
        password: hashedPassword
      });

      console.log(
        `Default admin created (${DEFAULT_ADMIN.username} / ${DEFAULT_ADMIN.password})`
      );
      return;
    }

    const passwordMatches = await bcrypt.compare(
      DEFAULT_ADMIN.password,
      existingUser.password
    );

    if (!passwordMatches) {
      existingUser.password = await bcrypt.hash(DEFAULT_ADMIN.password, 10);
      await existingUser.save();
      console.log(
        `Default admin password reset for ${DEFAULT_ADMIN.username}`
      );
    }
  } catch (error) {
    console.error("Error ensuring default admin:", error.message);
  }
}
