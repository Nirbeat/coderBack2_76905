import { Router } from "express";

const router = Router();

router.get("/", async (req, res) => {
    const users = [
        { username: "maxi" },
        { username: "carlos" },
        { username: "alejandro" }]
    res.json(users);
});

router.post("/", async (req, res) => {
    const user = req.body;
    res.json({ message: "usuario creado", user });
});

// SE PONDRA AL FINAL UN ENDPOINT QUE RESPONDA EN CASO DE NO COINCIDIR NINGUNO
// UTIL PARA TENER POR EJEMPLO UNA VISTA 404

// CON EL CAMBIO EN LA LIBRERIA QUE SE ENCARGABA DE LEER LAS RUTAS Y
// DETECTAR REGEXP, TAMBIEN QUEDÓ AFECTADA LA CAPTURA DE RUTAS INEXISTENTES
// ANTES DE EXPRESS 5 SE HACÍA ASÍ

// router.all("*", async(req, res) => {
//     res.status(404).send("404 - No se encuentra la ruta")
// });

// ACTUALMENTE SE RECOMIENDA USAR UN MIDDLEWARE GENÉRICO AL FINAL
// DE TODA LA CADENA (SACARÁN MAS PROVECHO EN BACKEND 3)

router.use((req, res)=>{
    res.status(404).send("404 - La ruta no se encuentra");
})
export default router;