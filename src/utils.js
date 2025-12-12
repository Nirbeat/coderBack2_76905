import { dirname } from "path";
import { fileURLToPath } from "url";
// IMPORTAMOS BCRYPT
import bcrypt from 'bcrypt';
// IMPORTAMOS JWT
import jwt from "jsonwebtoken";


export const serverRoot = dirname(fileURLToPath(import.meta.url));

// CREAMOS LAS FUNCIONES DE BCRYPT

export function createHash(password){
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
}

export function isValidPassword(password, hashedPassword){

    return bcrypt.compareSync(password, hashedPassword);
}
// COMPROBAMOS PRIMERO QUE ANDEN Y LUEGO EXPORTAMOS PARA USAR EN EL
// SESSION Y USERS ROUTERS
// const hash = createHash("hola");
// console.log(isValidPassword("hola", hash));

// CREAMOS LAS FUNCIONES DE JWT
export function generateToken(payload){
    return jwt.sign(payload, "soyelsecretodejwt", {expiresIn: "24h"});
}

export function verifyToken(token){
    return jwt.verify(token, "soyelsecretodejwt");
}
// PROBAMOS LAS FUNCIONES Y LAS EXPORTAMOS PARA HACER LAS FIRMAS Y EL MIDDLEWARE
const token = generateToken({nombre: "maxi"});

console.log(verifyToken(token));