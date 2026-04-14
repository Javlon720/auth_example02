import argon from "argon2"

import checkUser from "../db/checkUser.js"
import createUser from "../db/createUser.js"
import { query } from '../plugin/db.js'

export default async function indexRoutes(fastify) {
    fastify.post('/register', {
        schema: {
            body: {
                type: 'object',
                required: ['name', 'password', 'email', 'gender', 'age'],
                properties: {
                    name: { type: 'string' },
                    age: { type: 'integer', minimum: 0 },
                    email: { type: "string", format: 'email' },
                    gender: { type: 'string', enum: ['male', 'female'] },
                    password: {
                        type: "string", minLength: 6
                    }
                }
            }
        }
    },
        async (req, reply) => {
            const { name, age, gender, email, password } = req.body
            const normalizedEmail = email.toLowerCase()
            const existingUser = await query(checkUser, normalizedEmail)

            if (existingUser.rows.length > 0) {
                return reply.code(401).send({ message: `${normalizedEmail}  exist email` });
            }

            const hashedPassword = await argon.hash(password);

            await query(createUser, name, age, email, hashedPassword, gender)

            return reply.code(200).send({ message: `welcome back ${name}` })

        })
    fastify.post('/login',
        {
            schema: {
                body: {
                    type: "object",
                    required: ["password", "email"],
                    properties: {
                        password: { type: 'string', minLength: 6 },
                        email: { type: 'string', format: 'email' }
                    }
                }
            }
        },
        async (req, reply) => {
            const { password, email } = req.body
            const normalizedEmail = email.toLowerCase()
            const existingUser = await query(checkUser, normalizedEmail)

            const user = existingUser.rows[0]


            const validatePassword = await argon.verify(user.password, password)

            if (!user & !validatePassword) {
                return reply.code(401).send({ message: "Invalid email or password" })
            }

            return reply.code(200).send({ message: `welcome back ${user.name}` })
        }
    )
}