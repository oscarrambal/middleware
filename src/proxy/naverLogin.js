import express from 'express';
import { ExceptionMiddleware, GuardMiddleware, PathMiddleware, RotMiddleware } from '../middlewares/index.js';

export const NaverLoginProxy = (basename) => {
    const router = express.Router();
    // configuration for application
    router.use((req, res, next) => {
        req.appBasename = basename
        next();
    });
    router.use(GuardMiddleware);
    router.use(PathMiddleware);
    router.use(ExceptionMiddleware);
    router.use(RotMiddleware);
    router.use('/', (req, res, next) => {
        return res.status(404)
    })
    return router;
}