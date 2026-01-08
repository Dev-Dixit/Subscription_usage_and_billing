import express from "express";
import bodyParser from "body-parser";
import userRoutes from "./routes/user.routes.js"
import usageRoutes from "./routes/usage.routes.js"

const app = express();
app.use(bodyParser.json())

app.use("/users", userRoutes)
app.use("/usage", usageRoutes);

app.listen(4000, () => {
    console.log("server is running on port 4000")
});