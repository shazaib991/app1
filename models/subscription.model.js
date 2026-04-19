import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: [true, "subscription name is required"],
			trim: true,
			minLength: 2,
			maxLength: 100,
		},
		price: {
			type: Number,
			required: [true, "price is required"],
			min: [0, "price must be above 0"],
			max: [1000, "price must be less than 1000"],
		},
		currency: {
			type: String,
			enum: ["USD", "EUR", "PKR", "GBP"],
			default: "USD",
		},
		frequency: {
			type: String,
			enum: ["daily", "weekly", "monthly", "yearly"],
			default: "monthly",
		},
		category: {
			type: String,
			enum: ["Sports", "news", "entertainment", "lifestyle", "technology", "finance", "politics", "other"],
			required: true,
			default: "other",
		},
		paymentMethod: {
			type: String,
			required: true,
			trim: true,
		},
		status: {
			type: String,
			enum: ["active", "expired", "cancelled"],
			default: "active",
		},
		startDate: {
			type: Date,
			required: true,
			validate: {
				validator: (value) => value <= new Date(),
				message: "start date must be in the past",
			},
		},
		renewalDate: {
			type: Date,
			validate: {
				validator: (value) => value > this.startDate,
				message: "renewal date must be in the future",
			},
		},
		user: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},
	},
	{timestamps: true},
);

subscriptionSchema.pre("save", function (next) {
	if (!this.renewalDate) {
		const renewalPeriods = {
			daily: 1,
			weekly: 7,
			monthly: 30,
			yearly: 365,
		};

		this.renewalDate = new Date(this.startDate);
		this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency]);
	}

	if (this.renewalDate < new Date()) {
		this.status = "expired";
	}

	next;
});

const subscriptionModel = mongoose.model("Subscription", subscriptionSchema);

export default subscriptionModel;
