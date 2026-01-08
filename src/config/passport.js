// IMPORTAMOPS TODAS LAS DEPENDENCIAS ÚTILES
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JWTStrategy, ExtractJwt } from "passport-jwt";
import { Strategy as GitHubStrategy } from "passport-github2";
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

    // ESTRATEGIA LOCAL DE REGISTRO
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

    // ESTRATEGIA LOCAL DE LOGIN
    passport.use("login", new LocalStrategy({
        usernameField: "email",
        passwordField: "password",
        session: true
    },
        async (username, password, done) => {
            try {
                const user = await userModel.findOne({ email: username });
                if (user) {
                    if (isValidPassword(password, user.password)) {
                        done(null, user);
                    } else {
                        done(null, false);
                    }
                }
            } catch (error) {
                done(error, null)
            }
        }));


    // ESTRATEGIA OAUTH CON GITHUB
    // TODAS LAS OAUTH FUNCIONAN ELEMENTALMENTE IGUAL
    // A DIFERENCIA LA LAS ESTRATEGIAS LOCALES, SE SUELE USA UNA ÚNICA
    // QUE MANEJE REGISTRO Y LOGIN
    passport.use("github", new GitHubStrategy({
        clientID: "Ov23lifz5HoJXnH7kc3B",
        clientSecret: "442e9b9f274f9294cf31642235415d831561135d",
        callbackURL: "http://localhost:3000/api/sessions/login"
    }, async (accessToken, refreshToken, profile, done) => {
        try {

            // console.log(profile)
            // SE TOMARAN, DE LA RESPUESTA DE GITHUB, LOS DATOS RELEVANTES
            const { username } = profile;
            // SE PROCEDERÁ A CREAR EL USUARIO, COMO EN GITHUB EL NOMBRE
            // DE USUARIO ES ÚNICO Y EL MAIL PUEDE ESTAR OCULTO, USAREMOS
            // SIMPLEMENTE EL NOMBRE DE USUARIO
            const user = await userModel.findOne({ username });
            if (!user) {
                const newUser = await userModel.create({username});
                // AL RETORNAR UN DOCUMENTO, PARA ALGUNAS OPERACIONES
                // SERA NECESARIO CONVERTIRLO A OBJETO
                return done(null, newUser.toJSON());
            } else {
                return done(null, user.toJSON());
            }
        } catch (error) {
            return done(error, false);
        }
    }));

    // ESTRATEGIA DE JWT
    // OJO, SOLO DEBEMOS USARLA PARA VERIFICAR EL TOKEN
    passport.use("jwt", new JWTStrategy({
        // ESTE METODO DE EXTRACCION PUEDE PERSONALIZARSE
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: "soyelsecretodejwt"
    },
        async (payload, done) => {
            console.log(payload);
            return done(null, payload);
        }));


    // // ESTAS FUNCIONES SOLO SE USARÁN SI MANEJAMOS SESIONES
    // passport.serializeUser((user, done) => {
    //     done(null, user._id);
    // });

    // passport.deserializeUser(async (id, done) => {
    //     const user = userModel.findById(id);
    //     done(null, user);
    // });
}

// ESTA FUNCION EXTRAE LA COOKIE
function cookieExtractor(req){
    if(req && req.cookies){
        return req.cookies.jwt
    }
}

// CALLBACK PERSONALIZADO
export function passportCall(){
    return async (req, res, next) => {
        // LA DIFERENCIA ES QUE COMO SEGUNDO ARGUMENTO, EN VEZ DE PASAR
        // UN OBJETO, VAMOS A PASAR UN CALLBACK AUTOEJECUTABLE
        passport.authenticate("jwt", (err, user, info)=>{
            if(err) return next(err)
            if(!user){
                return res.status(401).json({error: info.toString()})
            }
            req.user = user;
            next();
        })(req, res, next)
    }
}