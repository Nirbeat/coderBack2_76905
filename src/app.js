import express from "express";
import { engine } from "express-handlebars";
import { mongoConnect } from "./database/mongoConnection.js";
import { serverRoot } from "./utils.js";
import usersRouter from "./routes/usersRouter.js";
import sessionsRouter from "./routes/sessionsRouter.js";
import viewsRouter from "./routes/viewsRouter.js";
import session from "express-session";
import MongoStore from "connect-mongo";
// IMPORTAR PASSPORT Y LA FUNCION DE INICIALIZACION
import passport from "passport";
import {initializePassport} from "./config/passport.js";

// IMPORT TEMPORAL DE JWT
import { generateToken, verifyToken } from "./utils.js";
import cookieParser from "cookie-parser";
// import fileStorage from "session-file-store";

const app = express();

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', serverRoot + '/views');

app.use(express.static(serverRoot + '/public'));

app.use(cookieParser("soylafirmadelserver"));

// const FileStore = fileStorage(session);

// LLAMAR A LA FUNCION QUE CONFIGURA PASSPORT Y AL MIDDLEWRE QUE LO AGREGA
// A LA APP
initializePassport();
app.use(passport.initialize());
// app.use(passport.session());

app.use(session({
    // store: new FileStore({
    //     path: "./sessions",
    //     ttl: 10,
    //     reapInterval: 5 // LIMPIA CADA N SEGUNDOS LAS SESIONES EXPIRADAS
    // }),
    store: new MongoStore({
        mongoUrl: "mongodb://localhost:27017/class-zero",
        ttl:10,
        autoRemove: 'interval',
        autoRemoveInterval: 1
    }),
    secret: "secretodecookie",
    resave: false,
    saveUninitialized: false,
}));


app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);
app.use("/", viewsRouter);

app.get("/jwt-assign",  async(req, res, next) => {

    const user = {
    "email" : "elmailpoderoso@mail",
    "password" : "contraseñaprosa"
}
    res.cookie("jwt", generateToken(user)).json({message: "cookie generada"});
})

app.listen(3000, ()=> {
    console.log("servidor en 3000")
    mongoConnect().then(()=>console.log("base de datos conectada"));
});