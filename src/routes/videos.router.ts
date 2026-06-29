import {Request, Response, Router} from 'express';

export const videosRouter = Router({});

type Video = {
    id: number
    title: string
    author: string
    canBeDownloaded: boolean
    minAgeRestriction: number | null // почему тут так делаем? 1й
    createdAt: string
    publicationDate: string
    availableResolutions: string[] // как это тоже понять, в документации я вижу что это массив в котором есть строки
}

type Erromessages = {
    message: string
    field: string
}

const videos: Video[] = [];


videosRouter.get('/hometask_01/api/videos' , (req: Request, res: Response) => {
    res.send(videos).status(200)
})
videosRouter.post('/hometask_01/api/videos' , (req: Request, res: Response) => {
    const {title,author,availableResolutions} = req.body; // как он разделяет запрос? понимая что одно title, другое автор и так далее 2й вопрос
    const errors: Erromessages[] = []
    if (!title || typeof title !== 'string') {
        errors.push({ message: 'title is required', field: 'title' })
    }
    if (!author || typeof author !== 'string') {
        errors.push({ message: 'author is required', field: 'author' })
    }
    if (!Array.isArray(availableResolutions) || !availableResolutions.every(r => typeof r === 'string')) {
        errors.push({ message: 'availableResolutions must be array of strings', field: 'availableResolutions' })
    }
    if (errors.length > 0) {
        return res.status(400).json({ errorsMessages: errors })
    }

    const newVideo = {
        id: Date.now(),
        title: title,
        author: author,
        canBeDownloaded: true,
        minAgeRestriction: null,
        createdAt: new Date().toISOString(),
        publicationDate: new Date().toISOString(),
        availableResolutions: availableResolutions
    }
    videos.push(newVideo)
    res.status(201).json(newVideo)
})
videosRouter.get('/hometask_01/api/videos/:id', (req: Request, res: Response) => {
    const id = Number(req.params.id)
    const video = videos.find(v => v.id === id)
    if (video) {
        res.sendStatus(200).json(video)
    } else {
        res.status(404).send('Video not found')
    }
})
videosRouter.put('/hometask_01/api/videos/:id', (req: Request, res: Response) => {
    const updateVideo = videos.find(v => v.id === Number(req.params.id))
    if (!updateVideo) {
        return res.sendStatus(404)
    }
    const errors: Erromessages[] = []
    if (!req.body.title || typeof req.body.title !== 'string') {
        errors.push({ message: 'title is required', field: 'title' })
    }
    if (!req.body.author || typeof req.body.author !== 'string') {
        errors.push({ message: 'author is required', field: 'author' })
    }
    if (typeof req.body.canBeDownloaded !== 'boolean') {
        errors.push({ message: 'canBeDownloaded must be a boolean', field: 'canBeDownloaded' })
    }
    if (req.body.minAgeRestriction !== null && (typeof req.body.minAgeRestriction !== 'number' || req.body.minAgeRestriction < 1 || req.body.minAgeRestriction > 18)) {
        errors.push({ message: 'minAgeRestriction must be a number 18 or null', field: 'minAgeRestriction' })
    }
    if (errors.length > 0) {
        return res.status(400).json({ errorsMessages: errors })
    }
    // updateVideo = {...req.body}
    updateVideo.title = req.body.title
    updateVideo.author = req.body.author
    updateVideo.availableResolutions = req.body.availableResolutions
    updateVideo.canBeDownloaded = req.body.canBeDownloaded
    updateVideo.minAgeRestriction = req.body.minAgeRestriction
    updateVideo.publicationDate = req.body.publicationDate

    res.status(204).send()
})
videosRouter.delete('/hometask_01/api/videos/:id', (req: Request, res: Response) => {
    const videoId = videos.findIndex(v => v.id === Number(req.params.id))
    if (videoId){
        videos.splice(videoId,1)
        res.sendStatus(204)
    } else {
        res.sendStatus(404)
    }
})