import express from "express";
import { engine } from "express-handlebars";
import { serverRoot } from "./utils.js";
import agruparRouter from "./router/agrupar.router.js";
import restringirRouter from "./router/restringir.router.js";
import ordenRouter from "./router/orden.routes.js";
import defaultRouter from "./router/default.router.js";
import paramsRouter from "./router/params.router.js";
import usersCustomRouter from "./router/customRouter/usersCustomRouter.js";

const app = express();

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', serverRoot + '/views');

app.use(express.static(serverRoot + '/public'));

// USAR LOS ROUTERS
// app.use("/api/users", agruparRouter)
// app.use("/api/users", defaultRouter)
// app.use("/", ordenRouter)
// app.use("/", restringirRouter)
// app.use("/", paramsRouter)
// app.use("/api/users", usersCustomRouter.getRouter())


app.listen(3000, ()=> {
    console.log("servidor en 3000")
});