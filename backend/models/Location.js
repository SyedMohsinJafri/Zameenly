import mongoose from 'mongoose';
const schema = new mongoose.Schema({ city: { type: String, required: true, trim: true }, area: { type: String, required: true, trim: true }, description: String, image: String, isPopular: { type: Boolean, default: false }, isActive: { type: Boolean, default: true } }, { timestamps: true, collation: { locale: 'en', strength: 2 } });
schema.index({ city: 1, area: 1 }, { unique: true });
export default mongoose.model('Location', schema);
