import express from "express";
import bodyParser from "body-parser";
import morgan from "morgan";
import methodOverride from "method-override";
import cors from "cors";
// DB Connection
import { connect } from "./db/conn.js";
// Routes
import routes from "./routes/Router.js";

const app = express();

app.use(cors());

app.use(express.json());

const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); 
app.use(morgan("dev")); 
app.use(methodOverride("_method"));

app.get("/", (req, res) => {
    res.write("Olá, Servidor Online!");
});

// Connect to DBMongo
connect();

// Routes
app.use("/api", routes);

app.listen(port, () => console.log(`Rodando em http://localhost:${port}`));
