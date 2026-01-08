import { Router } from "express";

const router = Router();

// A VECES IMPORTA MUCHO EL ORDEN DE LOS ENDPOINTS
// SI TENEMOS UN ENDPOINT CON PARAMS DEBEMOS PONERLO AL FINAL
router.get("/profile", async(req, res)=> {
    res.render("profile", {username: "Maxi"})
})

router.get("/:palabra", async(req, res)=> {
    res.send(req.params.palabra)
})

export default router;