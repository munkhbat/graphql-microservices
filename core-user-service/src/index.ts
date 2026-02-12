import dotenv from 'dotenv';
import express from 'express';
import { connectionDb } from './database';
import i18n from 'i18n';
import path from 'path';
import morgan from 'morgan';
import cors from 'cors';
import bodyParser from 'body-parser';
import http from 'http';
import router from './routes';
dotenv.config();

const { PORT, SERVICE_NAME } = process.env;

const app = express();

connectionDb().then(() => {
    app.listen(PORT, () => {
        console.log(`${SERVICE_NAME} is running on port ${PORT}`);
    });
})

i18n.configure({
    locales: ['en', 'mn'],
    defaultLocale: 'en',
    directory: path.join(__dirname, '/locales'),
    updateFiles: false,
    objectNotation: true,
})

app.use(i18n.init);
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.use(router)

const server: http.Server = http.createServer(app)
// listen
server.listen(PORT, async () => {
    console.log(`Listening on port for ${SERVICE_NAME}: ${PORT}`);
});

