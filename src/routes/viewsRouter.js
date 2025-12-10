import { Router } from "express";
import handleSession from "../middlewares/sessions.middlewares.js";

const router = Router();

// USAMOS EL MIDDLEWARE PARA LEER LA SESIÓN
router.use(handleSession);

router.get("/login",handleSession, async (req, res, next) => {
    try {
        res.render("login.handlebars");
    } catch (error) {
        console.log(error.message);
    }
});

router.get("/profile", async (req, res, next) => {
    const { first_name, last_name, email } = req.session.user;
    res.render("profile.handlebars", {
        first_name, last_name, email
    })

});
export default router;