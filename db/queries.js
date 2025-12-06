import pool from  "./pool"

async function getALLPokemons(){
    const {rows}=await pool.query("Select * from pokemons");
    return rows;
}
async function getAllTypes(){
    const {rows}=await pool.query("Select * from PokTypes");
    return rows;
}
async function addType(s,url){
    return await pool.query("Insert into PokTypes (type,imgurl) VALUES ($1, $2)",[s,url]);
}
async function addPokemon(nam, url,type)
{

    return await pool.query("Insert into Pokemons (imgurl, name, type) VALUES ($1, $2, $3)",[nam,url, type]);


}

export {getAllTypes, getALLPokemons, addPokemon, addType};