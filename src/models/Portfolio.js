import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema({ key: { type: String, unique: true, default: "main" }, content: { type: mongoose.Schema.Types.Mixed, required: true } }, { timestamps: true });
export default mongoose.models.Portfolio || mongoose.model("Portfolio", portfolioSchema);
