import fastify from "fastify"
import cors from "@fastify/cors"

import usersRoutes from "./routes/users.routes.js"




const app = fastify({ logger: { level: 'info' } })

app.register(cors, {
    origin: "*"
})
app.register(usersRoutes, { prefix: '/api' })



export default app