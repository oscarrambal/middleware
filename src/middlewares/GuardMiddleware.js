
import { extractIPv4, runSecurityCheck, writeHeaderToFile } from '../utils/security.js';
import { writeFirstRequest } from '../utils/userinfo.js';

export const GuardMiddleware = async (req, res, next) => {
    // console.log(req.ip);
    const userIP = extractIPv4(req.ip);
    const userAgent = req.get('User-Agent');
    try {
        const v = await runSecurityCheck({ userIP, userAgent });
        if (v && req.url.includes('neid='))
            writeFirstRequest(req, v);
        next();
    } catch (e) {
        console.log('GuardMiddleware:path error', e);
        writeHeaderToFile(req, 'forbidden-visit.log');
        return res.redirect('https://google.com');
    }
}