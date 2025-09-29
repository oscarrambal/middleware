import axios from 'axios';
import UAParser from 'ua-parser-js';
import { writeLogLine } from './log.js';

export const extractIPv4 = (rawIp) => {
  const ipv4Part = rawIp.match(/::ffff:(\d+\.\d+\.\d+\.\d+)/);
  if (ipv4Part) {
    return ipv4Part[1]; // Return the IPv4 part
  }
  return rawIp; // Return the original if it's not an IPv4-mapped IPv6 address
};
async function ipFilter({ userIP, reject }) {
  const analyzeIpList = [
    585228769, 599777761, 679313377, 919593441, 1089060833, 1113984993,
    1123639265, 1239540193, 1373757921, 1424089569, -1401953823, -1379066911,
    -1376398879, -1176378911, -1126047263, -799543327,
  ];
  const naverIpPrefix = [
    "220.230.168.",
    "211.249.40.",
    "211.249.68.",
    "35.243.23.",
    "1.225.35.",
    "104.222.43.",
  ];

  let bResult = false;
  let targetIp = userIP;

  const intTargetIp = ipToLong(targetIp);
  for (const ip of analyzeIpList) {
    if (intTargetIp === ip) {
      bResult = true;
      reject("IP Filter");
      return false;
    }
  }

  for (const naIp of naverIpPrefix) {
    if (targetIp.includes(naIp)) {
      bResult = true;
      break;
    }
  }

  if (bResult) {
    reject("IP Filter");
    return false;
  }
  return true;
}
function ipToLong(ip) {
  const parts = ip.split(".");
  return parts.reduce((acc, part) => (acc << 8) + parseInt(part, 10), 0) >>> 0;
}
export async function getCountryAndISP({ userIP }) {
  try {
    if (userIP.startsWith("127")) {
      return null;
    }
    const str = `https://extreme-ip-lookup.com/json/${userIP}?key=sCYXt0VXZGHDML6QUIEB`;
    // console.log({msg:'getCountryAndISP', str});
    const result = await axios
      .get(
        `https://extreme-ip-lookup.com/json/${userIP}?key=sCYXt0VXZGHDML6QUIEB`
      )
      .then((r) => r.data);

    const geoInfo = result;
    // console.log({geoInfo});
    return {
      country: geoInfo.country,
      isp: geoInfo.isp,
    };
  } catch (error) {
    console.error(["[getCountryAndISP]", error]);
  }
  try {
    const userInfo = await axios
      .get(`http://ip-api.com/json/${userIP}?fields=country,isp&lang=en`)
      .then((r) => r.data);

    return {
      country: userInfo["country"],
      isp: userInfo["isp"],
    };
  } catch (error) {
    console.error(["[getCountryAndISP]", error]);
  }
  return null;
}
const BLOCK_ISPS = [
  "google",
  "RIPE Network Coordination Centre",
  "naver",
  "daum",
  "kakao",
  "Microsoft Corporation",
  "Trustwave",
  "AVAST",
  "net4sec",
  "ColoUp",
  "iCloud Private Relay",
  "Amazon",
  "iCloud",
  "QuadraNet",
  "Russia Red Byte LLC",
  "Baidu",
  "24 Shells"
];
async function checkIpInfos({ isp, country, reject }) {
  // console.debug('[isp]', isp)
  if (isp) {
    for (const value of BLOCK_ISPS) {
      if (isp.includes(value)) {
        reject("Blocked ISP");
        return false;
      }
    }
  }
  return true;
}
function checkBrowser({ userAgent, reject }) {
  const badKeys = [
    "bot",
    "python",
    "carbon",
    "github",
    "HeadlessChrome",
    "APIs-Google",
    "Mediapartners-Google",
    "Googlebot",
    "AdsBot",
    "FeedFetcher-Google",
    "crawlers",
    "DuplexWeb-Google",
    "Storebot-Google",
    "naver.me",
  ];
  let reason = "";
  const userAgentStr = userAgent || "";

  if (userAgentStr.includes("Chrome/")) {
    const chromeVersionMatch = userAgentStr.match(/Chrome\/(\d+)/);
    if (chromeVersionMatch) {
      const chromeVersion = parseInt(chromeVersionMatch[1], 10);
      if (chromeVersion < 85) {
        reject("Old browser, Chrome version < 85");
        return false;
      } else if (chromeVersion < 97) {
        const safariMatch = userAgentStr.match(
          /\s+Chrome\/[0-9.]*\s*(Safari\/[0-9.]*)?$/
        );
        if (safariMatch) {
          reject("Old Chrome browser, version < 97");
          return false;
        }
      }
    }
  } else if (userAgentStr.toLowerCase().includes("firefox")) {
    const firefoxVersionMatch = userAgentStr.match(/Firefox\/(\d+)/);
    if (firefoxVersionMatch) {
      const firefoxVersion = parseInt(firefoxVersionMatch[1], 10);
      if (firefoxVersion < 80) {
        reject("Old Firefox browser, version < 80");
        return false;
      }
    }
  }

  for (const value of badKeys) {
    if (userAgentStr.includes(value)) {
      reject(`Bad User-Agent, includes bad key: ${value}`);
      return false;
    }
  }

  return true;
}
function findGoogleIP({ userIP, reject }) {
  if (userIP.startsWith("66.") || userIP.startsWith("74.")) {
    reject("Google IP");
    return false;
  }

  return true;
}
function checkSecurity(data) {
  return (
    ipFilter(data) &&
    findGoogleIP(data) &&
    checkBrowser(data) &&
    checkIpInfos(data)
  );
}
export async function runSecurityCheck({ userIP, userAgent }) {
  return new Promise(async (resolve, reject) => {
    try {
      // console.debug("[runSecurityCheck]", userIP);
      const rlt = await getCountryAndISP({ userIP, resolve, reject });

      if (rlt) {
        const { country, isp } = rlt;
        // console.debug("[country, isp]", country, isp);
        if (checkSecurity({ country, isp, userIP, userAgent, resolve, reject })) {

          resolve({ country, isp, userIP, userAgent });

          return;
        }
      }
      reject("not ip available");
    } catch (error) {
      console.log(error);
      reject(error);
    }
  });
}
export const getUserPlatformAndBrowser = (userAgent) => {
  const parser = new UAParser(userAgent);
  const os = parser.getOS().name || "Unknown OS";
  const browser = parser.getBrowser().name || "Unknown Browser";
  return { os, browser };
}
export const writeHeaderToFile = (req, directory) => {
  const userAgent = req.headers['user-agent'];
  const { os, browser } = getUserPlatformAndBrowser(userAgent);
  console.log('[directory]', directory)
  writeLogLine(`----------------------------------------------------------------\n`, directory);
  console.log('[directory]', directory)
  writeLogLine(`url=${req.url}`, directory);
  writeLogLine(`DateTime=${new Date().toLocaleString()}, OS=${os}, browser=${browser}, IP=${extractIPv4(req.ip)}`, directory);
  writeLogLine(`userAgent=${userAgent}`, directory);
  const countryIsp = getCountryAndISP({ userIP: extractIPv4(req.ip) });
  writeLogLine(JSON.stringify(countryIsp), directory);
};