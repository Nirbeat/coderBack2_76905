import { json, Router, urlencoded } from "express";
import { userModel } from "../models/usersModel.js";
import { createHash } from "../utils.js";
import passport from "passport";

const router = Router();

router.get('/get-users', async (req, res, next) => {
   try {
      const users = await userModel.find();
      res.json(users);
   } catch (error) {
      console.log(error.message);
   }
});

// CREAR RUTA FAIL REGISTER
router.get('/failure-register', async (req, res, next) => {
   res.status(400).json({message: "registro fallido"});
})

router.use(json());
router.use(urlencoded({extended: true}));

// ACA USAREMOS LA FUNCION QUE HACE EL HASH
// router.post('/register', async (req, res, next) => {

//    try {
//       const {first_name, last_name, email, password} = req.body;
//       const newUser = await userModel.create({first_name, last_name, email, password: createHash(password)});
      
//       res.json(newUser);
//    } catch (error) {
//       console.log(error.message);
//    }
// });

// CAMBIAR LA LOGICA DEL ROUTER USANDO AUTHENTICATE
router.post('/register',
   passport.authenticate("register", {failureRedirect: "/failure-register"}),
   async (req, res, next) => {
   res.status(200).json({message: "registro exitoso"});
});

// CAMBIAR LA LOGICA DEL ROUTER USANDO JWT


router.put('/update', async (req, res, next) => {

   try {
      const { email, first_name } = req.body;

      const users = await userModel.findOneAndUpdate({ email }, { first_name });
      
      res.json(users);
   } catch (error) {
      console.log(error.message);
   }
});

router.delete('/delete', async (req, res, next) => {
   try {
      const { email } = req.body;

      const users = await userModel.findOneAndDelete({ email });

      res.json(users);
   } catch (error) {
      console.log(error.message);
   }
});

// CREAR RUTA DE RESTAURACION DE CONTRASEÑA
// (explicar caso del put en forms)

export default router;