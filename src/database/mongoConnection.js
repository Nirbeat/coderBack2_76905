import mongoose from "mongoose";
import { env } from "../config/environment.js";

export async function mongoConnect(){
   // YA NO USAMOS EL STRING SINO LA VARIABLE DE ENTORNO
   await mongoose.connect(env.MONGO_URI);
}