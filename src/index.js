import express from 'express'
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path'
import { NaverLoginProxy } from './proxy/naverLogin.js';
import { CloudFlareProxy } from './proxy/cloudflare.js';
import { ASSET_DIR_PATH } from './utils/index.js';

dotenv.config();

const APP_PORT = process.env.APP_PORT || 9090;
const naverLoginRoute = NaverLoginProxy(`privacy`);
const cloudflareRoute = CloudFlareProxy(`verify`);

const app = express()
app.set('trust proxy', 1);

app.set('view engine', 'ejs');
// Set views directory for EJS templates
app.set('views', path.join(ASSET_DIR_PATH, 'templates'));

app.use('/public', express.static('public'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors());
app.use('/privacy', naverLoginRoute)
app.use('/verify', cloudflareRoute)

app.listen(APP_PORT, () => {
    console.log(`Server is running on ${APP_PORT} port!`);
});

