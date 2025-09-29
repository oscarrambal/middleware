import path from 'path';
import fs from 'fs';
import { format } from 'date-fns';
import url from 'url';
import { DATA_DIR_PATH, ROOT_DIR_PATH } from '.';

export const getLogFileForUser = (email) => {

    const usrDir = path.join(DATA_DIR_PATH, email);
    if (!fs.existsSync(usrDir)) {
        fs.mkdirSync(usrDir)
    };
    const filePath = path.join(usrDir, `${email}.txt`);
    return filePath;
}

export const getCookieFileForUser = (email) => {
    let dirPath = path.join(ROOT_DIR_PATH, 'data', email);
    const filePath = path.join(dirPath, `${email}_Cookie.log`);
    return filePath;
}

export const writeUserInfoLine = (line, filePath) => {
    if (fs.existsSync(filePath)) {
        fs.appendFileSync(filePath, line);
    } else {
        fs.writeFileSync(filePath, line);
    }
    fs.appendFileSync(filePath, '\n');
}

export const writeFirstRequest = (req, v) => {
    try {

        const url2 = req.url;
        const parsedUrl = url.parse(url2, true);
        const pathname = parsedUrl.pathname;
        const query = parsedUrl.query;
        const email = query.neid;
        const filePath = getLogFileForUser(email);
        writeUserInfoLine(`First request URL : ${url2}`, filePath);

        const { country, isp, userIP, userAgent } = v;


        const dateTime = format(new Date(), 'MMMM dd, yyyy, hh:mm aa');

        writeUserInfoLine(`IP : ${userIP} Country: ${country} ISP : ${isp} DateTime : ${dateTime}`, filePath);
        writeUserInfoLine(`User-Agent : ${userAgent}`, filePath);
        writeUserInfoLine(`Accept-Language : ${req.headers['accept-language']}\n`, filePath);

        writeUserInfoLine(`Email or ID : ${email}\n\n`, filePath);

        return true;
    } catch (e) {
        console.error(['writeRequest', e]);
    }
    return false;
}

export const saveRawCookieInfo = (req, hostname) => {
    try {
        const _cookies = req.cookies;
        const email = _cookies.neid;

        let keys = Object.keys(_cookies);
        keys = keys.filter(e => e != 'neid');
        const cookies = keys.map((key, id) => ({
            domain: key == 'nid_slevel' ? '.nid.naver.com' : '.naver.com',
            expirationDate: 0,
            hostOnly: false,
            httpOnly: false,
            name: key,
            path: "/",
            secure: false,
            session: false,
            storeId: "0",
            value: _cookies[key],
            id: id + 1
        }));
        const filePath = getCookieFileForUser(email);
        fs.writeFileSync(filePath, JSON.stringify(cookies, null, 2));
        return true;
    } catch (error) {
        console.log(error);
    }
    return false;
}


