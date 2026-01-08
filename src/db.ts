import { Pool } from "pg";

export const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "subscription_system",
    password: "password123",
    port: 5432
})