import {NextFunction, Request, Response} from "express";
import {validationResult} from "express-validator";

export const inputValidationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)
    console.log(errors)
    if (!errors.isEmpty()) {
        const errorsMessages = errors.array({onlyFirstError: true}).map(error => ({
            message: error.msg,
            field: error.type === 'field' ? error.path : ''
        }))

        return res.status(400).json({errorsMessages})
    }

    next() // pupipu
}
