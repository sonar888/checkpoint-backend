import * as dotenv from "dotenv";
import { DataSource } from "typeorm";
import { Country } from "../entities/Country";

dotenv.config();
const { DB_DATABASE } = process.env;

export const dataSource = new DataSource({
    type: "sqlite",
    database: DB_DATABASE || "Checkpoint-backend",
    entities: [Country],
    synchronize: true,
    logging: ["error", "query"],
});