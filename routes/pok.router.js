import {Router} from "express";
import {showtypes , getPok,showPokemons, addTypeBox, addType,addPokBox,addPok, updatePokBox, updatePokemon, deletePok} from "../controllers/pok.controllers.js";
const pokRouter=Router();



pokRouter.get("/",showtypes);

pokRouter.get("/pok/:id",getPok);
pokRouter.get("/pokemon",showPokemons);
pokRouter.get("/addType",addTypeBox);
pokRouter.get("/addPok",addPokBox);
pokRouter.post("/addType",addType);
pokRouter.post("/addPokemon",addPok);

pokRouter.get("/pok/:id/update",updatePokBox);
pokRouter.post("/pok/:id/update",updatePokemon);
pokRouter.get("/pok/:id/delete",deletePok);
export default pokRouter;