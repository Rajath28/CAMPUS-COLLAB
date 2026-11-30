import mongoose from 'mongoose';
const collaborationSchema = new mongoose.Schema({
  fromClub: { type: String, required: true },
  fromCollege: { type: String, required: true },
  toClub: { type: String, required: true },
  message: { type: String, required: true },
  contactEmail: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Accepted', 'Declined'], default: 'Pending' }
}, { timestamps: true });
export default mongoose.model('Collaboration', collaborationSchema);
