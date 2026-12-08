import mongoose from 'mongoose';
const propertySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 }, slug: { type: String, unique: true },
  description: { type: String, required: true, maxlength: 6000 }, propertyType: { type: String, required: true, enum: ['House','Apartment','Villa','Plot','Commercial','Office','Shop','Warehouse'] },
  listingType: { type: String, required: true, enum: ['Sale','Rent'] }, price: { type: Number, required: true, min: 0 }, negotiable: { type: Boolean, default: false },
  city: { type: String, required: true, index: true }, area: { type: String, required: true, index: true }, address: String,
  coordinates: { lat: Number, lng: Number }, bedrooms: { type: Number, default: 0 }, bathrooms: { type: Number, default: 0 }, kitchens: Number, floors: Number,
  coveredArea: Number, landArea: Number, areaUnit: { type: String, enum: ['Marla','Kanal','Square Feet','Square Yards'], default: 'Marla' }, parking: Number,
  furnishing: { type: String, enum: ['Furnished','Unfurnished','Semi-furnished'], default: 'Unfurnished' }, amenities: [String], features: [String], nearbyFacilities: [String],
  images: [{ url: String, publicId: String }], status: { type: String, enum: ['Draft','Pending','Approved','Rejected','Inactive'], default: 'Pending' },
  isFeatured: { type: Boolean, default: false }, verified: { type: Boolean, default: false }, views: { type: Number, default: 0 },
  agent: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, rejectionReason: String
}, { timestamps: true });
propertySchema.index({ title: 'text', description: 'text', city: 'text', area: 'text' });
propertySchema.pre('validate', function () { if (this.title && !this.slug) this.slug = `${this.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Math.random().toString(36).slice(2, 7)}`; });
export default mongoose.model('Property', propertySchema);
