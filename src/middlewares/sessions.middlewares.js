// UN MIDDLEWARE NO SIEMPRE NECESITA EL NEXT
// EN ESTE CASO, SOLO REVISAMOS LA SESION Y REDIRIGE SEGUN EL CASO
function handleSession(req, res) {
    if(req.session.user){
        res.redirect("/profile");
    }else{
        res.redirect("/login");
    }
}

export default handleSession;