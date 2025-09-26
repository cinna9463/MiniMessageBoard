import express from 'express';

import {indexRouter} from './routers/index_router.js';
import newRouter from './routers/new_router.js';
import public_Router from './routers/public_router.js';
import openRouter from './routers/open_router.js';

const app = express();
const PORT = 5000;

app.set('view engine', 'ejs');

app.use('/',indexRouter);
app.use('/new',newRouter);
app.use('/public',public_Router)
app.use('/open',openRouter)

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});