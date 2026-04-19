import subscriptionModel from "../models/subscription.model.js";

export const createSubscription = async (req, res, next) => {
	try {
		const subscription = await subscriptionModel.create({
			...req.body,
			user: req.user._id,
		});

		res.status(201).json({status: "success", data: subscription});
	} catch (error) {
		next(error);
	}
};

export const getSubscriptions = async (req, res, next) => {
	try {
		const subscriptions = await subscriptionModel.find({});

		if (!subscriptions) {
			return res.status(404).json({error: "there are no subscriptions"});
		}

		res.status(201).json({status: "success", data: subscriptions});
	} catch (error) {
		next(error);
	}
};

export const getUserSubscriptions = async (req, res, next) => {
	try {
		if (req.user.id != req.params.id) {
			return res.status(404).json({error: "unauthorized"});
		}

		const subscriptions = await subscriptionModel.find({user: req.user.id});

		if (!subscriptions) {
			return res.status(404).json({error: "there are no subscriptions"});
		}

		res.status(201).json({status: "success", data: subscriptions});
	} catch (error) {
		next(error);
	}
};
