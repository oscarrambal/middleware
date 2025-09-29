import path from 'path';
import fs from 'fs-extra'


const transformCookies = (_cookies, hostname) => {
    let keys = Object.keys(_cookies);
    keys = keys.filter(e => e != 'neid');
    return keys.map(key => ({
        domain: key == 'nid_slevel' ? '.nid.naver.com' : '.naver.com',
        expirationDate: 0,
        hostOnly: false,
        httpOnly: false,
        name: key,
        value: _cookies[key],
        path: "/",
        sameSite: 'no_restriction',
        secure: true,
        session: false,
        storeId: "0",
    }));
}

export const saveCookieInfo = (req) => {
    try {
        const _cookies = req.cookies;
        const username = _cookies.neid;
        const cookies = transformCookies(_cookies);

        const data = JSON.stringify({
            url: 'https://nid.naver.com',
            cookies
        }, null, 2);
        const filePath = path.join(LOGIN_DIR_PATH, username, `${username}_Cookie.json`);
        fs.writeFileSync(filePath, data);
        // saveCookieFile(data, username);
    } catch (error) {}
}
