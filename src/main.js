import 'dotenv/config';
import express from 'express';
import { connectDB } from './db/index.js';
import router from './router/index.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(router);

await connectDB();

app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});
