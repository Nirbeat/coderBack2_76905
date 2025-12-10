import {  Router, urlencoded } from "express";
import { userModel } from "../models/usersModel.js";

const router = Router();

// ESTE METODO ES EL EQUIVALENTE A EXPRESS.JSON(), PERO PARA LEER DATA
// ENVIADA POR UN FORMULARIO (FORM-URLENCODED)
router.use(urlencoded({extended:true}));

// //COMO BIEN EXPLIQUÉ, LA BUENA PRÁCTICA ES TENER LAS RESPONSABILIDAES
// //SEPARADAS, ASÍ QUE ESTE ENDPOINT DE REGISTRO EN REALIDAD SERÁ
// //REEMPLAZADO POR UNO EN usersRouter.JS
// router.post("/register", async (req, res, next) => {
//    const user = req.body;
//    try {
//       const users = await userModel.create(user);
//       res.json(users);
//    } catch (error) {
//       console.log(error.message);
//    }
// });

router.post("/login", async(req, res, next)=> {
    const {email, password} = req.body;
    try {
        const user = await userModel.findOne({email, password});
        if(user){
            req.session.user = user;
            res.redirect("/profile");
        }
    } catch (error) {
        console.log(error.message);
    }
});

export default router;