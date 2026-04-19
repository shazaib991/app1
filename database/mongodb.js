import "dotenv/config";
import mongoose from "mongoose";

if (!process.env.mongodb_uri) {
	throw new Error("provide mongodb_uri in .env");
}

const connectToDatabase = async () => {
	try {
		await mongoose.connect(process.env.mongodb_uri);
	} catch (error) {
		console.error("error connecting to database", error);
		process.exit(1);
	}
};

export default connectToDatabase;
