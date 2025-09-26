import * as express from 'express';
import * as path from 'path';
import { fileURLToPath } from 'url';

const indexRouter = express.Router();

let messages = [
    { id: 1, text: 'Hello World', author: 'John', date: Date.now() },
    { id: 2, text: 'Hi there', author: 'Jane', date: Date.now() }
];

let nextId = messages.length + 1;

async function addMessage(text, author) {
    messages.push({ id: nextId, text: text, author: author, date: Date.now() });
    nextId+=1;
}

async function getMessage(id)
{
    const msg = messages.find(msg => msg.id == id);
    // console.log(msg);
    return msg;
}

indexRouter.get('/', (req, res) => {
    res.locals.messages = messages;
    res.render('index');
});


indexRouter.get('/style.css',(req,res)=>
{
    const __dirname = path.dirname(fileURLToPath(import.meta.url));
    const style_path = path.join(__dirname, '../public/index_style.css');

    res.setHeader('Content-Type','text/css');
    res.sendFile(style_path,(err)=>
    {
        if(err)
        {
            console.log('failed to get index_style file');
            res.status(404).send();
        }
    });

});

export { indexRouter, addMessage, getMessage};