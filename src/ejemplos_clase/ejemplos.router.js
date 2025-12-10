// EJEMPLOS DE USO DE SESSIONS Y COOKIES

// app.post("/session", (req,res, next)=>{
//     req.session.user = req.body;
//     res.json({mensaje: "sesion iniciada"});
// });

// app.get("/session", async(req, res, next) =>{
//     res.json(req.session.user)
// });

// //ENDPOINTS DE PRUEBA PARA SETEAR Y VER COOKIES
// app.get('/set-cookie', (req, res) => {
//   res.cookie('nombre', 'valor', {
//       maxAge: 1000,
//       httpOnly: true,
//       secure: true, // SOLO SE ENVIA EN HTTPS
//     })
// // ES INSUFICIENTE ENVIAR LA COOKIE SOLA, HAY QUE MANDAR RESPUESTA TAMBIEN
//     .send('Cookie seteada'); 
// });

// app.get("/get-cookie", async(req, res, next) => {
//     res.json(req.cookies);
// });
// ------------------------------------------------------------------------