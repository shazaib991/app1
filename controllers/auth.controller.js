import mongoose from "mongoose";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import "dotenv/config";

export const signup = async (req, res, next) => {
	const session = await mongoose.startSession();
	session.startTransaction();

	try {
		const {name, email, password} = req.body;

		const existingUser = await User.findOne({email});

		if (existingUser) {
			const error = new Error("user already exists");
			error.statusCode = 409;
			throw error;
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		const newUsers = await User.create([{name, email, password: hashedPassword}], {session});

		const token = jwt.sign({userId: newUsers[0]._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});

		await session.commitTransaction();
		session.endSession();

		res.status(201).json({success: true, message: "User created successfully", data: {token, user: newUsers[0]}});
	} catch (error) {
		await session.abortTransaction();
		session.endSession();
		next(error);
	}
};

export const signin = async (req, res, next) => {
	try {
		const {email, password} = req.body;

		const user = await User.findOne({email});

		if (!user) {
			const message = "user not found";
			const error = new Error(message);
			error.statusCode = 404;
			throw error;
		}

		const isPasswordValid = await bcrypt.compare(password, user.password);

		if (!isPasswordValid) {
			const message = "password is invalid";
			const error = new Error(message);
			error.statusCode = 404;
			throw error;
		}

		const token = jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});

		res.status(200).json({success: true, message: "User signin successfull", data: {token, user: user}});
	} catch (error) {
		next(error);
	}
};

export const signout = async (req, res, next) => {};
