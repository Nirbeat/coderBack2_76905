import mongoose from "mongoose";

const usersSchema = new mongoose.Schema({
    username: String,
});

export const userModel = mongoose.model("users", usersSchema);