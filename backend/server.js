import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import api from './routes/api.js';

const app = express();
const here = path.dirname(fileURLToPath(import.meta.url));
app.set('trust proxy', 1);
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '3mb' }));
app.use(cookieParser());
app.use('/uploads', express.static(path.join(here, 'uploads'), { maxAge: '7d', immutable: true }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: true, legacyHeaders: false }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));
app.use('/api', api);
app.use((_req, res) => res.status(404).json({ message: 'Route not found.' }));
app.use((err, _req, res, _next) => { console.error(err); if (err.name === 'ValidationError') return res.status(400).json({ message: Object.values(err.errors).map(x => x.message).join(' ') }); if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid identifier.' }); res.status(500).json({ message: 'Something went wrong. Please try again.' }); });
const port = process.env.PORT || 5000;
if (!process.env.JWT_SECRET) { console.error('JWT_SECRET is required. Copy backend/.env.example to backend/.env and set a secret.'); process.exit(1); }
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/real_estate_platform').then(() => { console.log('MongoDB connected'); app.listen(port, () => console.log(`API listening on ${port}`)); }).catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
