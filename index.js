import express from "express";
import 'dotenv/config';
import path from "node:path"
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";



import pokRouter from "./routes/pok.router.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use('/', pokRouter);

app.use((err, req, res, next) => {
    
    res.render('w', { errors: err })
})
app.listen(3000, (error) => {


    console.log(`Started at http://localhost:3000`)
})

