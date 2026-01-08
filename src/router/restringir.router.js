import { Router } from "express";

const router = Router();

// PODEMOS UTILIZAR DISTINTAS ESTRATEGIAS PARA QUE LOS PARAMETROS CUMPLAN 
// CONDICIONES, POR EJEMPLO, USAR REGEXP PARA QUE SOLO TENGA CARACTERES VALIDOS
// EN VERSIONES DE EXPRESS MENORES A LA 5, SE PUEDE PASAR LA REGEXP
// DIRECTAMENTE EN LA RUTA
// router.get("/profile/:username([a-zA-Z]+)", async (req, res) => {
//     res.render("profile", {
//         username: req.params.username
//     });
// });

// ESTA REGEXP ACEPTA SOLO LETRAS MAYUSCULAS Y MINUSCULAS
const regexp = /^[a-zA-Z]+$/;

// EN VERSIONES POSTERIORES A LA 5, SE DEBE USAR ALGUN MIDDLEWARE O
// COMPROBACION EN EL CALLBACK MEDIANTE EXPRESIONES REGULARES

router.get("/profile/:username", async (req, res) => {

    if(regexp.test(req.params.username) ==false){
        res.send("se esperaba que la ruta tenga solo letras")
    }else{

        res.render("profile", {
            username: req.params.username
        });
    }

});
export default router;