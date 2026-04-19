import express from "express";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import connectToDatabase from "./database/mongodb.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
import arcjetMiddleware from "./middlewares/arcjet.middlware.js";

const app = express();
const port = 5000;

app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/subscriptions", subscriptionRouter);

app.use(arcjetMiddleware);
app.use(errorMiddleware);

app.get("/", (req, res) => {
	res.send("hello world");
});

// Initialize the database connection (important for serverless environments)
connectToDatabase();

app.listen(port, async () => {
	console.log("app is running on port " + port);
});

export default app;
