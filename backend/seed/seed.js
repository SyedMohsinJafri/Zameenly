import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../models/User.js';
import Property from '../models/Property.js';

if (process.env.NODE_ENV === 'production') throw new Error('The seed script is disabled in production.');
if (!process.env.MONGODB_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !process.env.DEMO_PASSWORD) throw new Error('Set MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD and DEMO_PASSWORD in backend/.env first.');
await mongoose.connect(process.env.MONGODB_URI);
const password = process.env.DEMO_PASSWORD;
const admin = await User.findOne({ email: process.env.ADMIN_EMAIL.toLowerCase() }) || new User({ email: process.env.ADMIN_EMAIL.toLowerCase() });
admin.name = 'Zameenly Admin'; admin.role = 'admin'; admin.password = process.env.ADMIN_PASSWORD; admin.isActive = true; await admin.save();
const cities = ['Lahore','Islamabad','Karachi','Rawalpindi','Faisalabad','Multan'];
const areas = ['DHA Phase 6','Gulberg III','Bahria Town','F-7','E-11','Clifton','PECHS','Bahria Town','Canal Road','Askari'];
const types = ['House','Apartment','Villa','House','Apartment','Commercial','Plot','House','Villa','Apartment'];
const agentSpecs = [['Ayesha Khan','hello.ayesha@example.com','Lahore'],['Hamza Malik','hamza.malik@example.com','Islamabad'],['Sara Ahmed','sara.ahmed@example.com','Karachi']];
const agents = [];
for (const [name,email,city] of agentSpecs) { const agent = await User.findOne({ email }) || new User({ email }); agent.name = name; agent.password = password; agent.role = 'agent'; agent.agencyName = `${city} Home Collective`; agent.bio = `Local property guidance across ${city}. Here to make your next move feel a little easier.`; agent.experience = 5; agent.isVerified = true; agent.isActive = true; agents.push(await agent.save()); }
const photoIds = ['photo-1600596542815-ffad4c1539a9','photo-1600607687939-ce8a6c25118c','photo-1600566753086-00f18fb6b3ea','photo-1600047509807-ba8f99d2cdde'];
const specs = Array.from({ length: 24 }, (_,i) => { const city = cities[i % cities.length]; const agent = agents[i % agents.length]; const listingType = i % 4 === 0 ? 'Rent' : 'Sale'; const propertyType = types[i % types.length]; const price = listingType === 'Rent' ? (85000 + (i % 7) * 30000) : (13500000 + (i % 9) * 7400000); return { title: `${['Sunlit','Welcoming','Thoughtfully planned','Roomy'][i%4]} ${propertyType.toLowerCase()} in ${areas[i%areas.length]}`, description: `A well-kept ${propertyType.toLowerCase()} in ${areas[i%areas.length]}, ${city}. Set in a friendly neighbourhood with everyday essentials close by. Get in touch to ask a question or arrange a visit.`, propertyType, listingType, price, negotiable: i%2===0, city, area: areas[i%areas.length], address: `${areas[i%areas.length]}, ${city}`, bedrooms: propertyType === 'Plot' ? 0 : 2 + i%4, bathrooms: propertyType === 'Plot' ? 0 : 2 + i%3, kitchens: 1, floors: 1 + i%2, coveredArea: 1200 + (i%6)*400, landArea: 5 + i%4, areaUnit: 'Marla', parking: 1 + i%2, furnishing: ['Furnished','Unfurnished','Semi-furnished'][i%3], amenities: ['Natural light','Nearby schools','Secure parking','Green spaces'].slice(0,2+i%3), features: [], nearbyFacilities: ['Schools','Markets'], images: [{ url: `https://images.unsplash.com/${photoIds[i%photoIds.length]}?auto=format&fit=crop&w=1200&q=85`, publicId: '' }], status: 'Approved', isFeatured: i<6, verified: true, agent: agent._id }; });
for (const item of specs) { const property = await Property.findOne({ title: item.title, city: item.city }) || new Property(item); Object.assign(property, item); await property.save(); }
console.log(`Seeded admin ${admin.email}, ${agents.length} agents and ${specs.length} sample properties.`);
await mongoose.disconnect();
