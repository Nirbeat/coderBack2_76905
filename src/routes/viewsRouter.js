import { Router } from "express";
import passport from "passport";
import { passportCall } from "../config/passport.js";

const router = Router();


router.get("/login", async (req, res, next) => {
    try {
        res.render("login.handlebars");
    } catch (error) {
        console.log(error.message);
    }
});

// //USAMOS LA ESTRATEGIA DE PASSPORT JWT COMO MIDDLEWARE 
// router.use(passport.authenticate("jwt", {session:false}));

// SI TENEMOS EL MIDDLEWARE PERSONALIZADO, ES IGUAL
router.use(passportCall())
router.get("/profile", async (req, res, next) => {
    // CON ESTO VEMOS COMO EL HEADER NO LLEGA DESDE EL NAVEGADOR A MENOS
    // QUE MANDEMOS EL HEADER A MANO
    // console.log(req.headers.Authorization)
    try {
        res.render("profile.handlebars", {
            username : req.user.username
        });
    } catch (error) {
        console.log(error.message)
    }
});

export default router;