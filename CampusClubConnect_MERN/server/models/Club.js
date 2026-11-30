import mongoose from 'mongoose';
const clubSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  college: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  email: { type: String, required: true, trim: true },
  members: { type: Number, default: 0 },
  tags: { type: [String], default: [] }
}, { timestamps: true });
export default mongoose.model('Club', clubSchema);
