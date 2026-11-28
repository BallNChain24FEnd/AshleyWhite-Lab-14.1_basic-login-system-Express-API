import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

// Create the schema for our users
const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    match: [/.+@.+\..+/, "Must match an email address!"],
  },

  password: {
    type: String,
    required: true,
    minlength: 8,
  },
});

// Hash the password before saving the user
userSchema.pre("save", async function () {
  // Only hash new or modified passwords
  if (this.isNew || this.isModified("password")) {
    const saltRounds = 10;

    // Replace the password with its bcrypt hash
    this.password = await bcrypt.hash(
      this.password,
      saltRounds
    );
  }
});

// Compare a login password with the stored hash
userSchema.methods.isCorrectPassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

// Create and export the User model
const User = model("User", userSchema);

export default User;
