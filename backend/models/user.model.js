import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,  // ✅ fixed
    unique: true,
  },
  email: {
    type: String,
    required: true,  // ✅ fixed
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: "",
  },
  searchHistory: {
    type: [String], // better to define array type explicitly
    default: [],
  },
});

// Export model
const User = mongoose.model("User", userSchema);
export default User;
