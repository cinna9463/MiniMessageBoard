import * as express from 'express';
import * as path from 'path';
import { fileURLToPath } from 'url';

import { addMessage } from './index_router.js';

const newRouter = express.Router();

newRouter.use(express.urlencoded({ extended: true }));

newRouter.get('/',(req,res)=>{
    res.render('new');
})

newRouter.post('/', (req, res) => {
    //console.log(req.body);
    const message = req.body.message;
    const author = req.body.author;
    addMessage(message, author);
    res.redirect('/');
});

newRouter.get('/style.css',(req,res)=>
{
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const style_path = path.join(__dirname, '../public/new_style.css');
    
    res.setHeader('Content-Type','text/css');
    res.sendFile(style_path,(err)=>
    {
        if(err)
        {
            console.log('failed to get new_style file');
            res.status(404).send();
        }
    });    
});

export default newRouter;
