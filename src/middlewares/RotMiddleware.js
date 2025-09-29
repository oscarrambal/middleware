import { doReqHeader } from "../merchant/doReqHeader.js";
import { doReqBody } from '../merchant/doReqBody.js';
import { getContentType } from "../utils/index.js";
import { fileLog, writeLogLine } from "../utils/log.js";
import { doResHeader } from "../merchant/doResHeader.js";
import { doResBody } from "../merchant/doResBody.js";
import { getOriginUrl } from "../merchant/pattern.js";

export const RotMiddleware = async (orgReq, orgRes) => {
    //main middleware
    const fullname = orgReq.fullname;
    const hostname = orgReq.hostname;
    const method = orgReq.method;
    const appBasename = orgReq.appBasename;

    const url2 = getOriginUrl(fullname, hostname, appBasename);
    const reqContentType = getContentType(orgReq.headers);
    const requestHeaders = doReqHeader(orgReq.headers, hostname, fullname);
    const neid = orgReq.neid;
    const requestBody = method === 'GET' ? null : doReqBody(orgReq.body, reqContentType, hostname, url2, method, neid);
    // requestHeaders['content-length'] = requestBody? Buffer.byteLength(requestBody):null;
    if (requestBody) {
        try {
            requestHeaders['content-length'] = Buffer.byteLength(requestBody, 'utf8');
        } catch (e) {
            try {
                requestHeaders['content-length'] = Buffer.byteLength(JSON.stringify(requestBody));
            } catch (e2) {
                console.log('RotMiddleware content-length error: ', url2, e2);
            }
        }
    }

    writeLogLine('\r\n\r\n-------Request---------', 'traffic.log');
    fileLog({
        method, url: url2.replace('naver', 'brevo'),
        neid,
        requestHeaders,
        requestBody,
        reqContentType,
        hostname
    }, 'traffic.log');

    try {
        const response = await fetch(url2, {
            method,
            headers: requestHeaders,
            body: method == 'GET' ? null : requestBody,
            credentials: 'include'
        });

        const status = response.status;
        const contentType = getContentType(response.headers);
        fileLog('-------------Response---------------', 'traffic.log');
        fileLog({ status }, 'traffic.log');
        const { headers, setCookies } = doResHeader(response.headers, hostname, url2, method, appBasename);

        Object.keys(headers).forEach(key => orgRes.setHeader(key, headers[key]));
        setCookies.forEach(c => orgRes.append('Set-Cookie', c));
        return await doResBody(response, orgRes, hostname, appBasename, contentType, url2, neid);
    } catch (e) {
        if (url2.includes('csp.repo.naver.only'))
            console.log(['RotMiddleware error', url2]);
        else {
            console.log(['RotMiddleware error', url2, e]);
        }
        return orgRes.status(404).send();
    }
}