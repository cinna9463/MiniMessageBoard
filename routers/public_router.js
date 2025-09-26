import * as express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const public_Router = express.Router();

// Serve static files from the "public" directory
public_Router.use(express.static(path.join(__dirname, '../public')));

export default public_Router;