import "dotenv/config";
import mongoose from "mongoose";

if (!process.env.mongodb_uri) {
	throw new Error("provide mongodb_uri in .env");
}

const connectToDatabase = async () => {
	if (mongoose.connection.readyState >= 1) {
		return; // Already connected
	}

	try {
		await mongoose.connect(process.env.mongodb_uri);
	} catch (error) {
		console.error("error connecting to database", error);
		throw error; // Let the caller handle it (e.g. middleware) instead of hard crashing Vercel
	}
};

export default connectToDatabase;
