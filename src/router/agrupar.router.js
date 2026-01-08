import { Router } from "express";

const router = Router();

// AGRUPAREMOS ROUTERS QUE TENGAN LA MISMA RUTA
router.route("/")
    .get( async (req, res) => {
        const users = [
            { username: "maxi" },
            { username: "carlos" },
            { username: "alejandro" }]
        res.json(users);
    })
    .post( async (req, res) => {
        const user = req.body;
        res.json({ message: "usuario creado", user });
    })



// router.get("/", async (req, res) => {
//     const users = [
//         { username: "maxi" }, 
//         { username: "carlos" }, 
//         { username: "alejandro" }]
//     res.json(users);
// });

// router.post("/", async (req, res) => {
//     const user = req.body;
//     res.json({ message: "usuario creado", user });
// })

export default router;