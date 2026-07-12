import {Request, Response, Router} from 'express';
import {blogsRepository} from "../repositories/repo-blogs";
import {
    blogsDescriptionValidation,
    blogsNameValidation,
    blogsUrlValidation,
    idValidation,
    inputValidationMiddleware
} from "../middlewares/errors-middleware";
import {superAdminMiddleware} from "../auth/middlewares/super-admin.guard.middleware";

export const blogsRouter = Router({});

blogsRouter.get('/', (req: Request, res: Response) => {
    const all = blogsRepository.getAllBlogs()
    res.status(200).json(all);
})

blogsRouter.post('/', superAdminMiddleware, blogsNameValidation, blogsDescriptionValidation, blogsUrlValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const {name, description, websiteUrl} = req.body;
    const newBlogs = blogsRepository.postBlogs(name, description, websiteUrl);

    res.status(201).json(newBlogs);
})

blogsRouter.get('/:id', idValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const findeteBlog = blogsRepository.getBlog(Number(req.params.id));
    if (!findeteBlog) {
        return res.sendStatus(404)
    }
    res.status(200).json(findeteBlog);
})

blogsRouter.put('/:id', superAdminMiddleware, idValidation, blogsNameValidation, blogsDescriptionValidation, blogsUrlValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const {name, description, websiteUrl} = req.body;
    const idBlogs = Number(req.params.id)
    const updateBlog = blogsRepository.updateBlog(idBlogs,name, description, websiteUrl)
    if (!updateBlog) {
        return res.sendStatus(404)
    }

    res.sendStatus(204);
})

blogsRouter.delete('/:id', superAdminMiddleware, idValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const deleteBlog = blogsRepository.deleteBlog(Number(req.params.id))
    if (!deleteBlog) {
        return res.sendStatus(404)
    }
    res.sendStatus(204)
})
