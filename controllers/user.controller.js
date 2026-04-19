import User from "../models/user.model.js";

export const getUsers = async (req, res, next) => {
	try {
		const users = await User.find();
		// const id = req.query.id;

		// if (id) {
		// 	const userById = await User.findOne({_id: id});
		// 	res.status(200).json({status: "successful", userById});
		// 	return;
		// }

		if (!users) {
			const message = "no users exist";
			const error = new Error(message);
			throw error;
		}

		res.status(200).json({status: "successful", users});
	} catch (error) {
		next(error);
	}
};

export const getUserById = async (req, res, next) => {
	try {
		const userById = await User.findOne({_id: req.params.id}).select("-password");

		if (!userById) {
			const message = "no users exist";
			const error = new Error(message);
			throw error;
		}

		res.status(200).json({status: "successful", userById});
	} catch (error) {
		next(error);
	}
};

// export const updateUserById = async (req, res, next) => {
// 	try {
// 		const {};
// 	} catch (error) {
// 		next(error);
// 	}
// };
