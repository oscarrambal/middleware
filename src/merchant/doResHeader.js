import { fileLog, writeLogLine } from '../utils/log.js';
import { getAfin } from './pattern.js';

import { replaceString } from "../utils/index.js";

export const doResHeader = (headers, hostname, url = undefined, method = 'GET', appBasename) => {
    const forbiddens = [
        "connection",
        'keep-aplive',
        'strict-transport-security',
        'x-frame-options',
        'content-security-policy',
        'content-encoding',
        'set-cookie',
        'access-control-allow-origin'
    ];

    const interests = [
        'policy',
        'refresh',
        'content-location'

    ]
    const afin = getAfin(hostname, appBasename);
    const newHeaders = {};
    const orgHeaders = {};

    headers.forEach((value, key) => {
        const key0 = key.toLowerCase();
        orgHeaders[key] = value;
        if (!forbiddens.includes(key0))
            newHeaders[key] = replaceString(value, afin);
    });

    newHeaders['Access-Control-Allow-Origin'] = '*';
    const orgCookies = headers.getSetCookie();
    let setCookies = {};
    fileLog({ orgCookies, orgHeaders }, 'traffic.log');

    if (orgCookies) {
        setCookies = orgCookies.map(s => replaceString(s, afin));
        setCookies.push(`nid_slevel=-1; expires=Sat, 01 Jan 2050 09:00:00 GMT; path=/; domain=.${hostname};`);
    }


    fileLog({ newHeaders, setCookies }, 'traffic.log');
    return {
        headers: newHeaders,
        setCookies: setCookies
    }
}