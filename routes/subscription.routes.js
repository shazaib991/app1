import {Router} from "express";
import authorize from "../middlewares/auth.middleware.js";
import {createSubscription, getSubscriptions, getUserSubscriptions} from "../controllers/subscription.controller.js";

const subscriptionRouter = Router();

subscriptionRouter.get("/", getSubscriptions);

subscriptionRouter.get("/:id", (req, res) => {
	res.send("get subscription by id");
});

subscriptionRouter.post("/", authorize, createSubscription);

subscriptionRouter.put("/:id", (req, res) => {
	res.send("update subscription by id");
});

subscriptionRouter.delete("/:id", (req, res) => {
	res.send("delete subscription by id");
});

subscriptionRouter.get("/user/:id", authorize, getUserSubscriptions);

subscriptionRouter.put("/:id/cancel", (req, res) => {
	res.send("cancel user subscription");
});

subscriptionRouter.get("/upcoming-renewals", (req, res) => {
	res.send("inform upcoming user subscription");
});

export default subscriptionRouter;
