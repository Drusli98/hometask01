import {Request, Response, Router} from 'express';
import {blogsRepository} from "../repositories/repo-blogs";
import {descriptionValidation, idValidation, inputValidationMiddleware, nameValidation, websiteUrlValidation} from "../middlewares/errors-middleware";

export const blogsRouter = Router({});

blogsRouter.get('/', (req: Request, res: Response) => {
    const all = blogsRepository.getAllBlogs()
    res.status(200).json(all);
})

blogsRouter.post('/', nameValidation, descriptionValidation, websiteUrlValidation, inputValidationMiddleware, (req: Request, res: Response) => {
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

blogsRouter.put('/:id', idValidation, nameValidation, descriptionValidation, websiteUrlValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const {name, description, websiteUrl} = req.body;
    const idBlogs = Number(req.params.id)
    const updateBlog = blogsRepository.updateBlog(idBlogs,name, description, websiteUrl)
    if (!updateBlog) {
        return res.sendStatus(404)
    }

    res.sendStatus(204);
})

blogsRouter.delete('/:id', idValidation, inputValidationMiddleware, (req: Request, res: Response) => {
    const deleteBlog = blogsRepository.deleteBlog(Number(req.params.id))
    if (!deleteBlog) {
        return res.sendStatus(404)
    }
    res.sendStatus(204)
})
