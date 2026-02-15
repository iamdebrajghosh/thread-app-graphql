import express from 'express';
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";

const app = express();
const PORT = Number(process.env.PORT) || 8000;

async function init() {
    // Create GraphQl Server
    const gqlServer = new ApolloServer({
        typeDefs: `
            type Query {
                hello: String
                say(name: String): String
            }
        `, // Schema
        resolvers: {
            Query: {
                hello: () => `Hey there, I am a graphql Server!`,
                say: (_,{name}: {name: String}, ) => `Hey ${name}, How are you?`
            }
        }
    });

    app.use(express.json());

    // Start the gqlServer
    await gqlServer.start();

    app.get('/', (req, res) => {
        res.json({ message: 'Server is up and running!'});
    });

    app.use('/graphql', expressMiddleware(gqlServer));

    app.listen(PORT,() => {
        console.log(`Server is running on port ${PORT}`);
    });
}

init();