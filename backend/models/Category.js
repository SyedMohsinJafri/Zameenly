import mongoose from 'mongoose';
export default mongoose.model('Category', new mongoose.Schema({ name: { type: String, required: true, unique: true, trim: true }, slug: { type: String, required: true, unique: true }, description: String, isActive: { type: Boolean, default: true } }, { timestamps: true }));
