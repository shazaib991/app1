import aj from "../arcjet.js";

const arcjetMiddleware = async (req, res, next) => {
	try {
		const decision = await aj.protect(req);

		if (decision.isDenied()) {
			if (decision.reason.isBot()) return res.status(403).json({error: "bot"});
			if (decision.reason.isRateLimit()) return res.status(429).json({error: "rate limit exceeded"});

			return res.status(403).json({error: "denied"});
		}

		next();
	} catch (error) {
		console.log("error from arc", error);
		next(error);
	}
};

export default arcjetMiddleware;
