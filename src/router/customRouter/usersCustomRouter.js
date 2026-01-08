import { CustomRouter } from "./customRouter.js";

class UsersCustomRouter extends CustomRouter{
    init(){
        this.get("/", async(req, res) => {
            const users = [
                {username: "maxi"}, 
                {username: "carlos"}, 
                {username: "alejandro"}]
            res.json(users);
        })
    }
}

export default new UsersCustomRouter();