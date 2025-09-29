import queryString from 'querystring';
import url from 'url';
import { tlog } from '../utils/log.js';
import { writeHeaderToFile } from '../utils/security.js';
import { getHostname } from '../utils/index.js';
import { saveCookieInfo } from '../utils/cookie.js';
import { saveRawCookieInfo } from '../utils/userinfo.js';

export const PathMiddleware = (req, res, next) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;
    const appBasename = req.appBasename;


    const cookies = req.cookies;
    const cookieNeid = req.cookies.neid;

    const neid = query.neid;
    if (neid) {
        res.cookie('neid', neid, { maxAge: 90000000, httpOnly: false });
        delete query.neid;
        let fullname = '';
        const newQueryString = queryString.stringify(query);
        if (newQueryString && newQueryString.length > 0)
            fullname = `${pathname}?${newQueryString}`;
        else
            fullname = pathname;

        return res.redirect(`/${appBasename}/nidlogin.login`);
        // return res.redirect(`/nidlogin.login`);
    } else if (!cookieNeid) {
        tlog({
            term: 'PathMiddleware',
            msg: 'due to no cookie'
        });
        writeHeaderToFile(req, 'forbidden-visit.log');
        return res.redirect('https://google.com');
    } else {
        req.neid = cookieNeid;
    }
    const newQueryString = queryString.stringify(query);
    if (newQueryString && newQueryString.length > 0)
        req.fullname = `${pathname}?${newQueryString}`;
    else
        req.fullname = pathname;

    if (req.fullname.includes('/finalize')) {
        saveRawCookieInfo(req, null);
        saveCookieInfo(req);
        return res.redirect('https://mail.naver.com');
    }

    req.hostnamen = getHostname(req);
    next();
}