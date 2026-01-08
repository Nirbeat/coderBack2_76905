import { dirname } from "path";
import { fileURLToPath } from "url";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";


export const serverRoot = dirname(fileURLToPath(import.meta.url));

// CREAMOS LAS FUNCIONES DE BCRYPT

export function createHash(password){
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
}

export function isValidPassword(password, hashedPassword){

    return bcrypt.compareSync(password, hashedPassword);
}

// CREAMOS LAS FUNCIONES DE JWT
export function generateToken(payload){
    return jwt.sign(payload, "soyelsecretodejwt", {expiresIn: "24h"});
}

export function verifyToken(token){
    return jwt.verify(token, "soyelsecretodejwt");
}