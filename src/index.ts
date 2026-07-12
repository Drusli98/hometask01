import express from 'express';
import {videosRouter} from "./routes/videos.router";
import {blogsRouter} from "./routes/blogs.router";
import {testingRouter} from "./routes/testing.router";
import {postsRouter} from "./routes/posts.router";

const app = express();
app.use(express.json());
const port = process.env.PORT || 5100;

app.get('/', (req, res) => res.send('Hi inkubator').status(200));
app.use('/videos' ,videosRouter)
app.use('/blogs', blogsRouter)
app.use('/testing', testingRouter)
app.use('/posts', postsRouter)

if (!process.env.VERCEL) {
    app.listen(port, () => console.log(`Example app listening on port ${port}!`));
}

export default app;
