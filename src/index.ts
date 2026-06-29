import express from 'express';
import {videosRouter} from "./routes/videos.router";


const app = express();
app.use(express.json());
const port = process.env.PORT || 5100;

app.get('/', (req, res) => res.send('Hi inkubator').status(200));
app.use(videosRouter)
app.listen(port, () => console.log(`Example app listening on port ${port}!`));