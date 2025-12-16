

const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("apollo-server-express");

const typeDefs = require("./typeDefs");
const resolvers = require("./resolvers");


async function start() {
  const app = express();
  const PORT = 4000; 

  app.use(cors());
  app.use(express.json());

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });


  await server.start();

  
  server.applyMiddleware({
    app,
    path: "/graphql",
  });

  app.listen(PORT, () => {
    console.log(`GraphQL сервер запущений: http://localhost:${PORT}${server.graphqlPath}`);
  });
}


start().catch((err) => {
  console.error(" Помилка запуску GraphQL сервера:", err);
});
