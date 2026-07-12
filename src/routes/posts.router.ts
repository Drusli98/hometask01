import { Router, Request, Response } from "express";
import {superAdminMiddleware} from "../auth/middlewares/super-admin.guard.middleware";
import {
    idValidation,
    inputValidationMiddleware,
    postsBlogIdValidation,
    postsContentValidation,
    postsShortDescriptionValidation,
    postsTitleValidation
} from "../middlewares/errors-middleware";
import {postsRepository} from "../repositories/repo-posts";


export const postsRouter = Router({});

postsRouter.get('/', (req: Request, res: Response) => {
    const all = postsRepository.getAllPosts()
    res.status(200).json(all)
})

postsRouter.get('/:id', idValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const post = postsRepository.getPost(String(req.params.id))
    if (!post) {
        return res.sendStatus(404)
    }
    res.status(200).json(post)
})

postsRouter.post('/', superAdminMiddleware, postsTitleValidation, postsShortDescriptionValidation, postsContentValidation, postsBlogIdValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const {title, shortDescription, content, blogId} = req.body
    const newPost = postsRepository.postPost(title, shortDescription, content, blogId)
    if (!newPost) {
        return res.sendStatus(404)
    }

    res.status(201).json(newPost)
})

postsRouter.delete('/:id', superAdminMiddleware, idValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const isDeleted = postsRepository.deletePost(String(req.params.id))
    if (!isDeleted) {
        return res.sendStatus(404)
    }
    res.sendStatus(204)
})

postsRouter.put('/:id', superAdminMiddleware, idValidation, postsTitleValidation, postsShortDescriptionValidation, postsContentValidation, postsBlogIdValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const {title, shortDescription, content, blogId} = req.body
    const isUpdated = postsRepository.updatePost(String(req.params.id), title, shortDescription, content, blogId)
    if (!isUpdated) {
        return res.sendStatus(404)
    }

    res.sendStatus(204)
})
