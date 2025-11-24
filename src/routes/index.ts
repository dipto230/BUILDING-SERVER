// import path from "path"
import { readUsers, writeUsers } from "../helper/fileDb"
import parseBody from "../helper/parseBody"
import addRoutes from "../helper/RouteHandler"
import sendJson from "../helper/sendJson"

addRoutes("GET", "/", (req, res) => {
        // res.writeHead(200, { "content-type": "application/json" })
        // res.end(JSON.stringify(
        //     {
        //         message: "i write this code on my own...",
        //         path: req.url
                
        //     }
    // ))
    sendJson(res, 200, {
        message: "hello this is custom router..",
        path:req.url,
    })
    
})

addRoutes("GET", "/api", (req, res) => {
    sendJson(res, 200, {
        message: "Health is now ok! with custom routes",
        path:req.url,
    })
})

addRoutes("POST", "/api/users", async(req, res) => {
    const body = await parseBody(req);
    const users = readUsers()
    const newUser = {
        //id: Date.now(),
        ...body
    };
    users?.push(newUser)
    writeUsers(users)
    sendJson(res, 201,{ success:true,data:body})
})

addRoutes("PUT", "/api/users/:id", async (req, res) => {
    const { id } = (req as any).params;
    const body = await parseBody(req);
    const users = readUsers()
    const index = users.findIndex((user: any) => user.id == id);
    if (index == -1) {
        sendJson(res, 404, {
            success: false,
            message: "User not found",
        });
    }
    users[index] = {
        ...users[index],
        ...body,
    };
    writeUsers(users);
    sendJson(res, 202, {
        success: true,
        message:`id ${id} user updated`,data:users[index],
    })
        
})