import mongoose from 'mongoose';
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  venue: { type: String, required: true },
  college: { type: String, required: true },
  hostClub: { type: String, required: true },
  category: { type: String, required: true },
  contactEmail: { type: String, required: true }
}, { timestamps: true });
export default mongoose.model('Event', eventSchema);
