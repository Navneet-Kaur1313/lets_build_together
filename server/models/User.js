import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  passwordHash: String,
  role: { type: String, default: 'client' } // 'admin' | 'client'
}, { timestamps: true });
export default mongoose.model('User', userSchema);