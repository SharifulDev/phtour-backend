import dotenv from 'dotenv'

dotenv.config()

interface EnvironmentConfig{
  PORT:string;
  DB_URL:string;
  NODE_ENV:string;
  TOKEN_SECRET :string;
  BCRYPT_SALT_ROUNDS : string;
  JWT_EXPIRES_IN: '1d' | '7d' | '30d'; 
}

const loadVariable  = ():EnvironmentConfig=>{
  const environmentVariable:string []= ["PORT","DB_URL","NODE_ENV","TOKEN_SECRET","BCRYPT_SALT_ROUNDS","JWT_EXPIRES_IN"]
  environmentVariable.forEach(key=>{
    if(!process.env[key]){
      throw new Error ("ENV KEY IS MISSING")
    }
  })

  return (
    {
      PORT:process.env.PORT!,
      DB_URL:process.env.DB_URL!,
      NODE_ENV:process.env.NODE_ENV!,
      TOKEN_SECRET:process.env.TOKEN_SECRET!,
      BCRYPT_SALT_ROUNDS:process.env.BCRYPT_SALT_ROUNDS!,
      JWT_EXPIRES_IN: '1d'
   
    }
  )
}


export const envVars = loadVariable()