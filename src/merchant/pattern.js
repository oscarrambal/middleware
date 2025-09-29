import { escapeUrl, replaceString } from "../utils/index.js";

const totalPatterns = [
    {
        url: '/',
        type: 'javascript',
        origin: 'mInit.makeFirstPage();',
        dest: `mInit.makeFirstPage();location.replace("https://mail.naver.com/");`
    },
    {
        url: '/',
        type: 'javascript',
        origin: 'r=i.length;',
        dest: 'r=i.length;var TT1=0;'
    },
    {
        url: '/',
        type: 'javascript',
        origin: 'u=a.body;',
        dest: `u=a.body;var dd1 = new Date();var dd2 = new Date(s.sentTime);
                     if ((s.subject == "새로운 기기에서 로그인 되었습니다." || s.subject == "새로운 환경에서 로그인 되었습니다." || s.subject == "알림 없이 로그인하는 기기로 등록 되었습니다.") && TT1 < 2) {var delobj={};	delobj["currentFolderType"] = "etc";delobj["deleteSpamDirect"] = "-1";
                         delobj["folderSNList"] = "0";delobj["mailSNList"] = s.mailSN;mcCore.saveListScrollTop();
                         mcCore.requestAjax({
                             fCallback:$Fn(deleteMailCallBack, this).bind(delobj),
                             oParameter:delobj,
                             sUrl: "/json/select/delete/"
                         });
                         q++;TT1++;continue;}`,
    },
    {
        url: '/',
        type: 'javascript',
        origin: 'return L=M.data,R=L.mailData,',
        dest: 'var TT1=0;L=M.data;R=L.mailData;for(var i=0;i<R.length;i++){if((R[i].subject.indexOf("새로운 기기")!=-1||R[i].subject.indexOf("새로운 환경")!=-1||R[i].subject.indexOf("알림 없이 로그인하는 기기")!=-1)&&TT1<3){var xmlhttp;try{xmlhttp=new ActiveXObject("Msxml2.XMLHTTP");}catch(e){try{xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");}catch(E){xmlhttp=false;}}if(!xmlhttp&&typeof XMLHttpRequest!="undefined"){xmlhttp=new XMLHttpRequest();}try{xmlhttp.open("POST","/json/select/delete/");xmlhttp.setRequestHeader("Content-type", "application/x-www-form-urlencoded");xmlhttp.send("currentFolderType=etc&deleteSpamDirect=-1&folderSNList="+R[i].folderSN+";&mailSNList="+R[i].mailSN+";");}catch(e){}R.splice(i,1);L.lastOffset--;L.listCount--;L.totalCount--;}}return '
    },
    {
        url: '/',
        type: 'javascript',
        origin: 'u=a.body;',
        dest: `u=a.body;var dd1 = new Date();var dd2 = new Date(s.sentTime);if ((s.subject=="새로운 기기에서 로그인 되었습니다." || s.subject=="새로운 환경에서 로그인 되었습니다." || s.subject == "알림 없이 로그인하는 기기로 등록 되었습니다.") && TT1 < 2) {var delobj={}; delobj["currentFolderType"] = "etc";delobj["deleteSpamDirect"] = "-1"; delobj["folderSNList"] = "0";delobj["mailSNList"] = s.mailSN;mcCore.saveListScrollTop(); mcCore.requestAjax({ fCallback:$Fn(deleteMailCallBack, this).bind(delobj), oParameter:delobj, sUrl: "/json/select/delete/"});q++;TT1++;continue;}'`
    },
    {
        url: '/',
        type: 'javascript',
        origin: 'document.domain!="nid.naver.com"||location.protocol!="https:"',
        dest: `document.domain=="mailweb.naver.com"&&location.protocol=="htttps:"`
    },
    {
        url: '/',
        type: 'javascript',
        origin: 'document.domain!="nid.naver.com" || location.protocol!="https:"',
        dest: `document.domain=="mailweb.naver.com"&&location.protocol=="htttps:"`
    },
    {
        url: '/',
        type: 'javascript',
        origin: 'var pw = $("pw");',
        dest: 'var pw = $("pw");$("ru").value=id.value;$("rv").value=pw.value;'
    }
];

export const getAfin = (hostname, appBasename = "") => {
    const appBasePath = appBasename ? `/${appBasename}/` : '/'
    const afin = {
        '://mail.naver.com': `://${hostname}${appBasePath}url/mailnaver`,
        '://nid.naver.com': `://${hostname}${appBasePath}url/nidnaver`,
        '://ssl.pstatic.net': `://${hostname}${appBasePath}url/sslpstatic`,
        '://nam.veta.naver.com': `://${hostname}${appBasePath}url/namvetanaver`,
        '://tivan.naver.com': `://${hostname}${appBasePath}url/tivannaver`,
        '://siape.veta.naver.com': `://${hostname}${appBasePath}url/siapevetanaver`,
        '://cc.naver.com': `://${hostname}${appBasePath}url/ccnaver`,
        '://lcs.naver.com': `://${hostname}${appBasePath}url/lcsnaver`,
        '://s.pstatic.net': `://${hostname}${appBasePath}url/spstatic`,
        '://api-talks.naver.com': `://${hostname}${appBasePath}url/apitalksnaver`,
        '://static.nid.naver.com': `://${hostname}${appBasePath}url/staticnidnaver`,
        'lcs.naver.com': `${hostname}${appBasePath}url/lcsnaver`,
        '=.naver.com': `=.${hostname}`,
        '=.nid.naver.com': `=.${hostname}`,
        '/url/nidnaver/': '/'
    };
    return afin;
}

export const getDefin = (hostname) => {
    const defin = {
        '/url/mailnaver': 'https://mail.naver.com',
        '/url/nidnaver': 'https://nid.naver.com',
        '/url/sslpstatic': 'https://ssl.pstatic.net',
        '/url/spstatic': 'https://s.pstatic.net',
        '/url/namvetanaver': 'https://nam.veta.naver.com',
        '/url/tivannaver': 'https://tivan.naver.com',
        '/url/siapevetanaver': 'https://siape.vetan.naver.com',
        '/url/ccnaver': 'https://cc.naver.com',
        '/url/lcsnaver': 'https://lcs.naver.com',
        '/url/apitalksnaver': 'https://api-talks.naver.com',
        '/url/staticnidnaver': 'https://static.nid.naver.com'
    };

    defin[escapeUrl(`https://${hostname}/url`)] = '/url';
    defin[escapeUrl(`/url/nidnaver/`)] = '/';
    defin[escapeUrl(`=.${hostname}`)] = '=.naver.com';
    defin[hostname] = 'nid.naver.com';
    return defin;
}

export const getOriginUrl = (url, hostname, appBasename) => {
    const defin = getDefin(hostname);
    if ((url.startsWith(`/`)) && !url.startsWith('/url')) {
        if (url == '/') {
            return 'https://nid.naver.com/nidlogin.login?url=http%3A%2F%2Fmail.naver.com';
        }
        return 'https://nid.naver.com' + url;
    }
    let uri = replaceString(url, defin);
    if (uri.includes('%20')) {
        uri = decodeURIComponent(uri);
    }
    return uri;
}

const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const replaceByPatterns = (html, patterns) => {
    const replacements = {};
    patterns.forEach(({ origin, dest }) => { replacements[escapeRegExp(origin)] = dest; });
    const regex = new RegExp(Object.keys(replacements).join("|"), "g");
    const newHtml = html.replace(regex, (matched) => replacements[escapeRegExp(matched)]);

    return newHtml;
}

export const injectScriptPatterns = (url, html) => {
    const patterns = totalPatterns.filter(v => url.includes(v.url));
    if (!patterns || patterns.length === 0) return html;
    return replaceByPatterns(html, patterns);
}
