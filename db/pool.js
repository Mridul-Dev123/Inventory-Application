import {Pool} from "pg"

const pool=new Pool(
    {
        host:process.env.PG_HOST,
        user:process.env.PG_USER,
        database:process.env.PG_DATABASE,
        password:process.env.PG_PASSWORD,
        port:5432
    }
)


export default pool;