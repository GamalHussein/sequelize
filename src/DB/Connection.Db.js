import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config({
    path: `.env.${process.env.DOT_ENV}`
});

export const sequelize = new Sequelize(

    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: process.env.DB_DIALECT,
        logging: false
    }

);

export const connectDB = async () => {

    try {

        await sequelize.authenticate();

        console.log("Database Connected Successfully");

    } catch (error) {

        console.log("Database Connection Failed:", error);

        throw error;

    }

};

export const syncDB = async () => {
    try {
        await sequelize.sync({ alter: true });

        console.log("Database Synced Successfully");

    } catch (error) {
        console.log("Database Sync Failed:", error);
        throw error;
    }
};