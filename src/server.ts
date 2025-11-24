import http, { IncomingMessage, Server, ServerResponse } from "http"
import  path  from 'path';
import config from "./config";
import { RouteHandler, routes } from "./helper/RouteHandler";
import "./routes"
import findDynamicRoute from "./helper/dynamicRouteHandler";



const server: Server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
    console.log("Server is Running")


    const method = req.method?.toUpperCase() || ""
    const path = req.url || "";
    const methodMap = routes.get(method)
    const handler:RouteHandler|undefined = methodMap?.get(path)
    if (handler) {
        handler(req,res)

        
    } else if (findDynamicRoute(method,path)) {
        const match = findDynamicRoute(method, path);
        (req as any).params = match?.params;
        match?.handler(req,res)
    }
    else {
        res.writeHead(404, { "content-type": "application/json" })
        res.end(
            JSON.stringify({
                success: false,
                message: "Route not found!!!",
                path,
            })
        )
    }
    //root route
    // if (req.url == "/" && req.method == "GET") {
    //     res.writeHead(200, { "content-type": "application/json" })
    //     res.end(JSON.stringify(
    //         {
    //             message: "i write this code on my own...",
    //             path: req.url
                
    //         }
    //     ))
    // }
    //health route
    // if (req.url == "/api" && req.method == "GET") {
    //     res.writeHead(200, { "content-type": "application/json" })
    //     res.end(JSON.stringify(
    //         {
    //             message: "Health is now ok",
    //             path: req.url
    //         }
    //     ))
    // }

    //user route
    // if (req.url == "/api/users" && req.method == "POST") {
    //     let body = "";
    //     req.on("data", chunk => {
    //         body += chunk.toString();

    //     })
    //     req.on("data", () => {
    //         try {
    //         const parseBody = JSON.parse(body)
    //             console.log(body)
    //             console.log("test purpose");
    //         res.end(body)
               
    //         } catch (err: any) {
    //             console.log(err?.message)
    //        }
    //     })  

            
    // }
})

server.listen(config.port, () => {
    console.log(`server port listing at ${config.port}`)
})
