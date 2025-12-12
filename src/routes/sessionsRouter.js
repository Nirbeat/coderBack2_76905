import { json, Router, urlencoded } from "express";
import { userModel } from "../models/usersModel.js";
import passport from "passport";
import { isValidPassword } from "../utils.js";
const router = Router();

// CREAMOS LA RUTA LOGIN FAILED

router.get("/failed-login", async(req, res, next) => {
    res.status(400).json({message: "fallo el login"});
})

router.use(urlencoded({ extended: true }));
router.use(json());

// EN ESTA RUTA VALIDAREMOS EL PASSWORD
// router.post("/login", async(req, res, next)=> {
//     const {email, password} = req.body;
//     try {
//         const user = await userModel.findOne({email});
//         if(isValidPassword(password,user.password)){
//             req.session.user = user;
//             res.status(200).redirect("/profile");
//         }else{
//             res.status(403).json({message: "fallo el login"});
//         }
//     } catch (error) {
//         console.log(error.message);
//     }
// });

// CAMBIAR LA LOGICA DEL ROUTER USANDO AUTHENTICATE
router.post("/login", passport.authenticate("login", {failureRedirect: "/api/sessions/failed-login"}), async(req, res, next)=> {
    res.status(200).json({message: "logueado exitosamente"})
});
export default router;