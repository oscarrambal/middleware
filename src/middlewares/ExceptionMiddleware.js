import { getOriginUrl } from "../merchant/pattern.js";

export const ExceptionMiddleware = (req, res, next) => {
    const fullname = req.fullname;
    const hostname = req.hostname;
    const appBasename = req.appBasename;
    const url2 = getOriginUrl(fullname, hostname, appBasename);
    if (url2.includes('csp.repo.naver.only')) return res.status(404).send();
    next();
}