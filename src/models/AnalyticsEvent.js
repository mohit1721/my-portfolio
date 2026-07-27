import mongoose from "mongoose";

const analyticsEventSchema = new mongoose.Schema({
  type: { type: String, required: true }, page: String, project: String, visitorId: String, referrer: String, device: String, browser: String, country: String,
}, { timestamps: true });
analyticsEventSchema.index({ createdAt: 1 });
export default mongoose.models.AnalyticsEvent || mongoose.model("AnalyticsEvent", analyticsEventSchema);
