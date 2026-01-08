import { json, Router, urlencoded } from "express";
import { userModel } from "../models/usersModel.js";
import passport from "passport";
import { generateToken } from "../utils.js";

const router = Router();

router.use(urlencoded({ extended: true }));
router.use(json());

//ESTE ES EL ENDPOINT QUE GOLPEA EL LINK DEL FORMULARIO
router.get("/github", passport.authenticate("github"));

//EN LA RUTA DEL CALLBACK SE GENERA EL TOKEN
router.get("/login",
    passport.authenticate("github", { session: false }),
    async (req, res, next) => {
        // AUTHENTICATE GUARDA EN REQ.USER LOS DATOS DEL USUARIO
        console.log("de la ruta de /api/session/login", req.user);
        // GENERO EL TOKEN CON LOS DATOS DE REQ.USER
        const token = generateToken(req.user);
        res
          .cookie("jwt", token, { httpOnly: true })
          .redirect("/profile");
    }
);

export default router;