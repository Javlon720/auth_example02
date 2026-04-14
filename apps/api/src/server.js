import app from "./app.js";
import {config} from "@shared/config"

async function start() {
    try {
        await app.listen({ port: config.api_port })
    } catch (error) {
        console.log(error.message);
        process.exit(1)
    }
}

await start()



