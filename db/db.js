import {Pool} from 'pg'

const dbInstance = new Pool({
    connectionString:"postgresql://neondb_owner:npg_zW7am3lyUvhQ@ep-wispy-brook-adsrru9i-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
});

(async function(){
  try{
    let res = await dbInstance.query("CREATE TABLE IF NOT EXISTS USERTable(USER_NAME VARCHAR(20),EMAIL VARCHAR(20) PRIMARY KEY);");
    console.log("Db connected ",res)
  }
  catch(err){
    console.log("error in db connection ", err)
  }
})();
export default dbInstance;