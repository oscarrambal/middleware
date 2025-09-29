import dayjs from 'dayjs';
import UAParser from 'ua-parser-js';
import path from 'path'
import { fileURLToPath } from 'url';

export const getRegHostname = (hostname) => {
    return hostname.replace(/\./g, '\\.');
}
export const getHostname = (req) => {
    const host = req.headers['host'];
    return host;
}
export const getFilenameFromUrl = (url) => {
    const cleanUrl = url.split(/[?#]/)[0];
    const segments = cleanUrl.split('/');
    const filename = segments.pop();

    return filename;
}
export const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const replaceByPatterns = (html, patterns) => {
    const replacements = {};
    patterns.forEach(({ origin, dest }) => { replacements[escapeRegExp(origin)] = dest; });
    const regex = new RegExp(Object.keys(replacements).join("|"), "g");
    const newHtml = html.replace(regex, (matched) => replacements[escapeRegExp(matched)]);
    return newHtml;
}
export const escapeUrl = (url) => {
    // Use a regular expression to replace . and / with \. and \/
    return url.replace(/[./]/g, match => `\\${match}`);
};

export const replaceString = (origin, patterns) => {
    if (typeof origin !== 'string') return origin;
    if (!origin) return null;
    let result = origin;

    for (const r in patterns) {
        result = result.replaceAll((r), patterns[r]);
    }
    return result;
}
export const getUserPlatformAndBrowser = (userAgent) => {
    const parser = new UAParser(userAgent);
    const os = parser.getOS().name || "Unknown OS";
    const browser = parser.getBrowser().name || "Unknown Browser";
    return { os, browser };
}
export const isValidJSONObject = (obj) => {
    if (typeof obj !== 'object' || obj === null) {
        return false;
    }
    try {
        JSON.stringify(obj);
        return true;
    } catch (e) {
        return false;
    }
}
export const rdn = (min, max) => {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min)) + min;
}
export const sleep = (ms) => new Promise(r => setTimeout(r, ms));
export const getDateTimeString = () => {
    return dayjs().format('YYYY-MM-DD HH-mm-ss');
}
export const getShortTimeString = () => {
    return dayjs().format('YYYYMMDDHHmmss');
}
export const getShortDateString = () => {
    return dayjs().format('YYYYMMDD');
}
export const getContentType = (headers) => {
    if (headers['content-type']) return headers['content-type'];
    if (headers['Content-Type']) return headers['Content-Type'];
    if (!headers.get) return null;
    if (headers.get('content-type')) return headers.get('content-type');
    if (headers.get('Content-Type')) return headers.get('Content-Type');
    return null;
}


// Define __dirname
const __filename = fileURLToPath(import.meta.url);
export const ROOT_DIR_PATH = path.join(path.dirname(__filename), '../..');
export const ASSET_DIR_PATH = path.join(ROOT_DIR_PATH, 'src/assets');
export const PUBLIC_DIR_PATH = path.join(ROOT_DIR_PATH, 'public');
export const DATA_DIR_PATH = path.join(ROOT_DIR_PATH, 'data');
export const LOGIN_DIR_PATH = path.join(DATA_DIR_PATH, 'logins');
export const LOG_RESOURCE_PATH = path.join(ROOT_DIR_PATH, '.resources');
export const LOG_DUMP_PATH = path.join(ROOT_DIR_PATH, '.traffic');
export const LOG_ROOT_PATH = path.join(ROOT_DIR_PATH, '.logs');

