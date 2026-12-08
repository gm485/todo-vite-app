import http from 'node:http'
import {supabase} from "./supabaseClient.js"
import {sendJSONResponse} from "./sendJSONResponse.js"
import {getAllTodos} from "./actions/getAllTodos.js"

const PORT = 8000



const server = http.createServer(async (req,res) => {
    //we need to know where the request is coming from
    const reqUrl = req?.url
 
    const urlObj = new URL(req.url || '', `http://${req.headers.host}`);
    const queryObj = Object.fromEntries(urlObj.searchParams)


    if (urlObj.pathname === "/api/todos" && req.method === 'GET') {
        let filteredTodos = await getAllTodos();
        console.log("TEST", queryObj)

        sendJSONResponse(res, 200, {ok: true, todos: filteredTodos});
        return;

    } else if (reqUrl === "/api/todos/priority" && req.method === "GET") {
        const { data, error } = await supabase
            .from('todos')
            .select('*')
            .eq('priority', 1);

        sendJSONResponse(res, 200, error ? {error: error.message} : {ok: true, todos: data});
    } else if (urlObj.pathname.startsWith("/api/todos/") && req.method === "GET") {
        const id = urlObj.pathname.split("/").pop(); // Extract the ID from the URL
        const { data, error } = await supabase
            .from('todos')
            .select('*')
            .eq('id', id);

        sendJSONResponse(res, 200, error ? {error: error.message} : {ok: true, todos: data});
    }
    else {
        sendJSONResponse(res, 404, {error: "not found", message: "the route does not exist"})
    }
})

server.listen(PORT, () => console.log(`server running on ${PORT}`))
