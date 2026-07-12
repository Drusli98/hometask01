import {body, param} from "express-validator";

export const blogsNameValidation = body('name')
    .isString().withMessage('name must be a string')
    .trim()
    .isLength({min: 3, max: 15})
    .withMessage('name is incorrect');
// pupidipipu
export const blogsDescriptionValidation = body('description')
    .isString().withMessage('description must be a string')
    .trim()
    .isLength({min:10, max: 500}).withMessage('description should be between 10 and 500 characters ')
    .withMessage('description is incorrect');

export const blogsUrlValidation = body('websiteUrl')
    .trim()
    .isLength({min: 7, max: 100}).withMessage('websiteUrl should be between 7 and 100 characters ')
    .isURL().withMessage('websiteUrl most be a  url type')
    .withMessage('websiteUrl is incorrect')

export const postsTitleValidation = body('title')
    .isString().withMessage('title must be a string')
    .trim()
    .isLength({min: 1, max: 30})
    .withMessage('title is incorrect')

export const postsShortDescriptionValidation = body('shortDescription')
    .isString().withMessage('shortDescription must be a string')
    .trim()
    .isLength({min: 1, max: 100})
    .withMessage('shortDescription is incorrect')

export const postsContentValidation = body('content')
    .isString().withMessage('content must be a string')
    .trim()
    .isLength({min: 1, max: 1000})
    .withMessage('content is incorrect')

export const postsBlogIdValidation = body('blogId')
    .isString().withMessage('blogId must be a string')
    .trim()
    .isLength({min: 1})
    .withMessage('blogId is incorrect')

export const idValidation = param('id')
    .exists().withMessage('ID is required')
    .isString().withMessage('ID must be a string')
    .isLength({ min: 1 }).withMessage('ID must not be empty')
    .isNumeric().withMessage('ID must be a numeric string');
