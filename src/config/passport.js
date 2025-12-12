// IMPORTAMOPS TODAS LAS DEPENDENCIAS ÚTILES
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { userModel } from "../models/usersModel.js";
import { createHash, isValidPassword } from "../utils.js";

// SE CREA UNA ENORME FUNCION QUE CONFIGURA PASSPORT

// PASSPORT USA EL MÉTODO use() QUE PERMITE SETEAR CADA UNA DE LAS ESTRATEGIAS
// LO COMPLEJO ES LA SINTAXIS EXTENSA DE CADA ESTRATEGIA A CONFIGURAR

// EL PRIMER ARGUMENTO DE use() ES EL NOMBRE DE LA ESTRATEGIA, QUE NOS 
// VA A SERVIR PARA IDENTIFICARLA. EL SEGUNDO, ES EL OBJETO AL PARTIR
// DEL CUAL SE CREA LA ESTRATEGIA

// EL CONSTRUCTOR DE LA ESTRATEGIA LLEVA PRIMERO UN OBJETO DE CONFIGURACION
// Y LUEGO UN CALLBACK

// EL OBJETO DE CONFIGURACION NOS PERMITE PASAR LOS DATOS DE LA REQUEST
// AL CALLBACK (SEGUNDO ARGUMENTO DEL CONSTRUCTOR), LOS NOMBRES DE LOS
// CAMPOS QUE LLEVARAN LA DATA A PROCESAR (ojo que username y password son solo
// identificadores), Y UN BOOLEANO QUE NOS DICE SI SE VA A MANEJAR 
// SISTEMA DE SESIONES O NO

// EL CALLBACK RECIBE LA REQUEST (SI SE USA passReqToCallback), LO QUE SE
// RECIBE POR EL CAMPO USERNAME Y PASSWORD, Y UNA FUNCION done() QUE ES EL
// EQUIVALENTE A next()

// EN EL CALLBACK VA LA LÓGICA QUE NECESITEMOS, RECIBIENDO LA REQUEST SI ES 
// NECESARIO, Y HACIENDO LAS PETICIONES A LA DB. NO OLVIDAR TRY/CATCH

// LA FUNCION done RECIBE COMO PRIMER ARGUMENTO ERROR (SI LO HUBO), Y COMO
// SEGUNDO ARGUMENTO LOS DATOS DEL REGISTRO (SI LOS HAY)
// COMO done FUNCIONA COMO next, SE ESPERA QUE NO DEVUELVA DATOS QUE AFECTEN
// AL FLUJO DE LA APLICACION YA QUE ESTOS DATOS LOS RECIBE PASSPORT PARA
// SEGUIR SU CADENA DE EJECUCIÓN

// POR ÚLTIMO, SE USAN LOS METODOS DE PASSPORT PARA MANEJAR LAS SESIONES,
// EN CASO QUE LAS ESTEMOS USANDO
export function initializePassport() {

    passport.use("register", new LocalStrategy({
        passReqToCallback: true,
        usernameField: "email",
        passwordField: "password",
        session: true
    },
        async (req, username, password, done) => {
            try {
                password = createHash(password);
                const newUser = await userModel.create({ ...req.body, password });
                done(null, newUser);
            } catch (error) {
                done(error, null)
            }
        }));


    passport.use("login", new LocalStrategy({
        usernameField: "email",
        passwordField: "password",
        session: true
    },
        async (username, password, done) => {
            try {
                const user = await userModel.findOne({email: username});
                if(user){
                    if(isValidPassword(password, user.password)){
                        done(null, user);
                    }else{
                        done(null, false);
                    }
                }
            } catch (error) {
                done(error, null)
            }
        }));


    passport.serializeUser((user, done) => {
        done(null, user._id);
    });

    passport.deserializeUser(async (id, done) => {
        const user = userModel.findById(id);
        done(null, user);
    });

}
