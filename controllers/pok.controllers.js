
import pool from "../db/pool.js";
import asyncHandler from "../utils/asyncHandler.js";
async function showtypes(req, res) {
  try {
    const { rows: pok } = await pool.query("SELECT * FROM PokTypes");

    res.render("index", { pok, showType: false });

  } catch (error) {
    console.error("Error fetching PokTypes:", error);
    res.status(500).send("An error occurred while fetching types.");
  }
}

async function addTypeBox(req, res) {

  try {
    const { rows: pok } = await pool.query("SELECT * FROM PokTypes");

    res.render("index", { pok, showType: true });

  } catch (error) {
    console.error("Error fetching PokTypes:", error);
    res.status(500).send("An error occurred while fetching types.");
  }

}


const getPok = async (req, res) => {
  try {
    const id = req.params.id
    const { rows } = await pool.query("Select * from Pokemons where id=$1", [Number.parseInt(id)]);
    return res.render('pokemons', { rows: rows[0], id });
  }
  catch (e) {
    res.render('w')

  }
}




const showPokemons = async (req, res) => {
  try {
    const { rows } = await pool.query("Select * from Pokemons");
    return res.render('allPokemons', { rows });

  }
  catch (e) {
    res.render('w')
  }

}


const addType = async (req, res) => {
  try {
    const { typeName, img } = req.body;
    const insertion = await pool.query("insert into Poktypes (type, imgUrl) values ($1, $2)", [typeName, img]);
    return res.status(200).redirect("/");
  }
  catch (e) {
    res.render('w');
  }
}

const addPokBox = async (req, res) => {
  try {

    let { rows: pokemons } = await pool.query("Select * from Pokemons");

    let { rows: types } = await pool.query("Select distinct type from Poktypes ");

    types.forEach(ty => ty.type);

    return res.render("allPokemons", { rows: pokemons, showPok: true, types });

  } catch (error) {
    console.error("Error fetching PokTypes:", error);
    res.status(500).send("An error occurred while fetching types.");
  }
  return res.render("w");
}
const addPok = async (req, res) => {
  try {
    console.log(req.body)
    const { pokName, type, imgUrl } = req.body;
    const insert = await pool.query("insert into  Pokemons(imgUrl, name, type) values ($1, $2, $3) ", [imgUrl, pokName, type])
    res.status(200).redirect("/pokemon")
  }
  catch (error) {
    console.error("Error fetching PokTypes:", error);
    res.status(500).send("An error occurred while fetching types.");
  }
}


const updatePokBox = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const { rows: pokemon } = await pool.query("Select * from Pokemons where id=$1", [id]);
  const { rows: allTypes } = await pool.query("Select distinct type from PokTypes");
  return res.render("UpdatePok", { pokemon: pokemon[0], allTypes, id });


})



const updatePokemon = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const { pokName, type, imgUrl } = req.body;
  const re = await pool.query("update Pokemons set name=$1, type=$2, imgurl=$3 where id=$4", [pokName, type, imgUrl, id]);
  return res.redirect("/pokemon");
})

const deletePok=asyncHandler(async (req,res)=>{
  const id = req.params.id;
  const re=await pool.query("Delete from Pokemons where id=$1",[id]);
  return res.redirect("/pokemon");
})
export { showtypes, getPok, showPokemons, addTypeBox, addType, addPokBox, addPok, updatePokBox, updatePokemon, deletePok }
