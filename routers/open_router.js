import express from 'express';
import {getMessage} from './index_router.js'

const openRouter = express.Router();

openRouter.get('/:id',async (req,res)=>{
    const msg = await getMessage(req.params.id);
    // console.log(msg);
    res.render('open',{message:msg})
});

export default openRouter;