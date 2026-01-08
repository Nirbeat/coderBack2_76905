import { Router } from "express";

const router = Router();

// PODEMOS USAR LA PROPIEDAD PARAMS PARA AUDITAR LOS PARAMETROS CUANDO SE REPITEN
// EN ESTE CASO VAMOS A QUERER QUE LOS USERID SEAN NUMERICOS UNICAMENTE

router.param("userID", (req, res, next, userID)=>{
    if(isNaN(userID)){
        res.send("se esperaba que el id fuera solo numerico")
    }else{
        next()
    }
})

router.get("/:userID", async (req, res)=>{
    const users = [
        {username: "maxi", id:1}, 
        {username: "carlos", id:2}, 
        {username: "alejandro", id:3}];

    const user = users.find(user=> user.id == req.params.userID);
    res.json(user);
});

router.put("/:userID", async(req, res) =>{
    const updatedUser = req.body;
    res.json({message: "usuario actualizado", updatedUser});
});

export default router;