import { replaceString } from "../utils/index.js";
import { getDefin } from "./pattern.js";

export const doReqHeader = (incomingHeaders, hostname, fullname=undefined) => {
    const newHeaders = {};
    const defin = getDefin(hostname);
    const forbiddens = [ 
        'origin',    
        'hosting_continent_code', 
        'hosting_country_code', 
        'hosting_white_ip',
        'x-forwarded-proto', 
        'x-server_port', 
        'x-server_protocol', 
        'x-simplexi',
        'x-host', 'from',
        'connection', 'referer', 
        'host',
        'x-forwarded-proto',
        'x-simplexi', 'hosting_continent_code',
        'hosting_country_code', 
        'hosting_white_ip', 'mod_security-message', 
        // 'content-length',
        'from', 'x-forwarded-host',
        'x-forwarded-server', 'x-forwarded-for'
    ];
    
    for(const key in incomingHeaders){
        const key0 = key.toLowerCase();
        if (!forbiddens.includes(key0)) {
            newHeaders[key] = replaceString(incomingHeaders[key], defin);
        }
        
        if(key0=='cookie') {
            const regex = /neid=[^;]+;/g;
            newHeaders[key] = newHeaders[key].replace(regex, '');
        }        
    }    
    if(fullname){
        if(fullname.startsWith("/?") || fullname=="/" || fullname.includes('mailnaver')){
            newHeaders['Origin'] = 'https://nid.naver.com';
            newHeaders['Referer'] = 'https://nid.naver.com/';
        }else if(fullname.includes('tivannaver')){
            newHeaders['Origin'] = 'https://nid.naver.com';
            newHeaders['Referer'] = 'https://nid.naver.com/';
        }else if(fullname.includes('siapevetanaver')){
            newHeaders['Origin'] = 'https://nid.naver.com';
            newHeaders['Referer'] = 'https://nid.naver.com/';
        }else if(fullname.includes("sslpstatic")){
            newHeaders['Origin'] = 'https://ssl.pstatic.net';
            newHeaders['Referer'] = 'https://ssl.pstatic.net/';
        }else{
            newHeaders['Origin'] = 'https://nid.naver.com';
            newHeaders['Referer'] = 'https://nid.naver.com/';
        }
    }
    
    return newHeaders;
}