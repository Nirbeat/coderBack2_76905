// // FUNCIONES DE JWT
// import { generateToken, verifyToken } from "./utils.js";

// // ENDPOINT PARA GENERAR Y LEER EL TOKEN
// app.get("/jwt-assign",  async(req, res, next) => {

//     const user = {
//     "email" : "elmailpoderoso@mail",
//     "password" : "contraseñaprosa"
// }
//     res.cookie("jwt", generateToken(user)).json({message: "cookie generada"});
// })

// // ENDPOINT PARA LEER EL TOKEN
// app.get("/jwt-assign",  async(req, res, next) => {

//     const user = {
//     "email" : "elmailpoderoso@mail",
//     "password" : "contraseñaprosa"
// }
//     res.cookie("jwt", verifyToken(user)).json({message: "cookie leida"});
// })