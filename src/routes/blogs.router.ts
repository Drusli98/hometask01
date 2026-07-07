import {Request, Response, Router} from 'express';
import {blogsRepository} from "../repositories/repo-blogs";

export const blogsRouter = Router({});

blogsRouter.get('/', (req: Request, res: Response) => {
    const all = blogsRepository.getAllBlogs()
    res.status(200).json(all);
})

blogsRouter.post('/', (req: Request, res: Response) => {
    const {name, description, websiteUrl} = req.body;
    const newBlogs = blogsRepository.postBlogs(name, description, websiteUrl);

    res.status(201).json(newBlogs);
})

blogsRouter.get('/:id', (req: Request, res: Response) => {
    const findeteBlog = blogsRepository.getBlog(Number(req.params.id));
    res.status(200).json(findeteBlog);
})

blogsRouter.put('/:id', (req: Request, res: Response) => {
    const {name, description, websiteUrl} = req.body;
    const idBlogs = Number(req.params.id)
    const updateBlog = blogsRepository.updateBlog(idBlogs,name, description, websiteUrl)

    res.sendStatus(204);
})

blogsRouter.delete('/:id', (req: Request, res: Response) => {
    const deleteBlog = blogsRepository.deleteBlog(Number(req.params.id))
    if (deleteBlog) {
        res.sendStatus(204)
    }
})