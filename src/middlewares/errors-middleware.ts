import {NextFunction, Request, Response} from "express";
import {body, validationResult, param} from "express-validator";

export const nameValidation = body('name')
    .isString().withMessage('name must be a string')
    .trim()
    .isLength({min: 3, max: 15})
    .withMessage('name is incorrect');

export const descriptionValidation = body('description')
    .isString().withMessage('description must be a string')
    .trim()
    .isLength({min:10, max: 500}).withMessage('description should be between 10 and 500 characters ')
    .withMessage('description is incorrect');

export const websiteUrlValidation = body('websiteUrl')
    .trim()
    .isLength({min: 7, max: 100}).withMessage('websiteUrl should be between 7 and 100 characters ')
    .isURL().withMessage('websiteUrl most be a  url type')
    .withMessage('websiteUrl is incorrect')

export const idValidation = param('id')
    .exists().withMessage('ID is required')
    .isString().withMessage('ID must be a string')
    .isLength({ min: 1 }).withMessage('ID must not be empty')
    .isNumeric().withMessage('ID must be a numeric string');

export const inputValidationMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
        const errorsMessages = errors.array({onlyFirstError: true}).map(error => ({
            message: error.msg,
            field: error.type === 'field' ? error.path : ''
        }))

        return res.status(400).json({errorsMessages})
    }

    next()
}
