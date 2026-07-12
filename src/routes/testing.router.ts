import {Request, Response, Router} from 'express'
import {videos} from "./videos.router";
import {blogsRepository} from "../repositories/repo-blogs";
import {postsRepository} from "../repositories/repo-posts";


export const testingRouter = Router({})

testingRouter.delete('/all-data', (req: Request, res: Response) => {
    videos.length = 0
    blogsRepository.deleteAllBlogs()
    postsRepository.deleteAllPosts()
    res.sendStatus(204)
})
