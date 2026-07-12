import { NextFunction, Request, Response } from 'express';
import { ADMIN_USERNAME, ADMIN_PASSWORD } from '../../settings/config';

export const superAdminMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const auth = req.headers['authorization'] as string;

    if(!auth) {
        return res.status(401).json({message: 'Unauthorized'})
    }

    const [authType, token] = auth.split(' ');
    if (authType !== 'Basic' || !token){
        return res.status(401).json({message: 'Unauthorized'})
    }

    const credentials = Buffer.from(token, 'base64').toString('utf-8');
    const [username, password] = credentials.split(':');

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        return next();
    }

    return res.status(401).json({message: 'Unauthorized'})
};
