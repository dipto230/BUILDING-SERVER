// import path from "path"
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
    sendJson(res, 201,{ success:true,data:body})
})