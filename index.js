import express from 'express';
import { leer } from './controllers/leer.controller.js';
const api = express();
api.use(express.json());

const port = 3000;


api.get('/', (req, res) =>{
    res.send("conectado")
} )

api.post('/lectura', leer)


api.listen(port, () => {
    console.log(`Conectado a la url http://localhost:${port}`)
})