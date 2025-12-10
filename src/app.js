import express from "express";
import { engine } from "express-handlebars";
import { mongoConnect } from "./database/mongoConnection.js";
import { serverRoot } from "./utils.js";
import usersRouter from "./routes/usersRouter.js";
import sessionsRouter from "./routes/sessionsRouter.js";
import viewsRouter from "./routes/viewsRouter.js";
// IMPORTAR COOKIE-PARSER
// LO COMENTAMOS PORQUE NO LO ESTAMOS USANDO DIRECTAMENTE
// import cookieParser from "cookie-parser";

// IMPORTAR SESSION
import session from "express-session";
// IMPORTAR FILESTORE
// LO COMENTAMOS PORQUE NO LO ESTAMOS USANDO
// import fileStorage from "session-file-store";

// IMPORTAR MONGOSTORE
import MongoStore from "connect-mongo";

const app = express();

// CONFIGURAR HANDLEBARS COMO VIEW ENGINE
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
// CONFIGURAR CARPETA DE VISTAS PARA HANDLEBARS
app.set('views', serverRoot + '/views');

// CONFIGURAR CARPETA DE ARCHIVOS ESTÁTICOS
app.use(express.static(serverRoot + '/public'));

// // USAR COOKIE-PARSER
// // COMO PRIMER ARGUMENTO, SE PUEDE PASAR UN SECRET QUE FIRMA LAS COOKIES
// // ES DECIR, EL SERVIDOR SE ASEGURA QUE FUE EL QUIEN LA CREO
// app.use(cookieParser("soylafirmadelserver"));

// CREAR CLASE DE FILESTORE
// const FileStore = fileStorage(session);

// CONFIGURAR SESSION EN EL MIDDLEWARE
// PRIMERO SOLO, LUEGO CON FILESTORE Y MONGOSTORE
app.use(session({
    // EN LA PROPIEDAD STORE SE PUEDE CONFIGURAR POR QUE MEDIO SE
    // GUARDARAN LAS SESIONES, SI NO EXISTE SE QUEDAN EN MEMORIA RAM
    // store: new FileStore({
    //     path: "./sessions",
    //     ttl: 10,
    //     reapInterval: 5 // LIMPIA CADA N SEGUNDOS LAS SESIONES EXPIRADAS
    // }),
    store: new MongoStore({
        mongoUrl: "mongodb://localhost:27017/class-zero",
        ttl:10,
        // CONFIGURAMOS PARA QUE LAS SESIONES SE EXPIRADAS SE ELIMINEN
        // AUTOMATICAMENTE EN UN MINUTO
        autoRemove: 'interval',
        autoRemoveInterval: 1
    }),
    // FIRMA DE LAS COOKIES DEL SISTEMA DE SESSIONS
    secret: "secretodecookie",
    // ESTAS PROPIEDADES EN FALSE EVITAN QUE SE GUARDEN SESIONES VACIAS
    resave: false,
    saveUninitialized: false,
}));

app.use("/api/users", usersRouter);
app.use("/api/sessions", sessionsRouter);
app.use("/", viewsRouter);

app.listen(3000, ()=> {
    console.log("servidor en 3000")
    mongoConnect().then(()=>console.log("base de datos conectada"));
});