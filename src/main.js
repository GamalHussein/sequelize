import express from "express";
import { connectDB, syncDB, sequelize } from "./DB/Connection.Db.js";

import "./modules/associations.js";

import router from "./routes/index.js";
import errorHandler from "./middlewares/ErrorHandler.js";

const app = express();

app.use(express.json());
app.use(router);
app.use(errorHandler);

const PORT = 3000;

const startServer = async () => {
    try {
        await connectDB();

        console.log(
            "Registered Models:",
            Object.keys(sequelize.models)
        );

        await syncDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Application startup failed:", error);
    }
};

startServer();