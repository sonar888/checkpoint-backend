import "reflect-metadata";
import { ApolloServer } from "@apollo/server";
import { buildSchema } from "type-graphql";
import { dataSource } from "./config/db";

import dotenv from "dotenv";
import { startStandaloneServer } from "@apollo/server/standalone";
import CountryResolver from "./resolvers/CountryResolver";

dotenv.config();

const port = 3000;

async function startServer() {
    await dataSource.initialize();
    console.log("Database connected");

    const schema = await buildSchema({
        resolvers: [CountryResolver],
    });

    const apolloServer = new ApolloServer({ schema: schema });
    const { url } = await startStandaloneServer(apolloServer, {
        listen: {port}
    })
    console.log(`Server started at ${url}`);

};

startServer();