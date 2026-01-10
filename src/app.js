import express from "express";
import { engine } from "express-handlebars";
import { mongoConnect } from "./database/mongoConnection.js";
import { serverRoot } from "./utils.js";
import usersRouter from "./routes/usersRouter.js";
import sessionsRouter from "./routes/sessionsRouter.js";
import viewsRouter from "./routes/viewsRouter.js";
import passport from "passport";
import {initializePassport} from "./config/passport.js";
import { env } from "./config/environment.js";
import cookieParser from "cookie-parser";

const app = express();

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', serverRoot + '/views');

app.use(express.static(serverRoot + '/public'));
app.use(cookieParser("soylafirmadelserver"));

initializePassport();
app.use(passport.initialize());

app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);
app.use("/", viewsRouter);

app.listen(env.PORT, ()=> {
    console.log(`servidor en ${env.PORT}`)
    mongoConnect().then(()=>console.log("base de datos conectada"));
});