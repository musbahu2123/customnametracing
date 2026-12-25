// src/models/Subscriber.ts
import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
      index: true,
    },
    source: {
      type: String,
      default: "footer",
      maxlength: 64,
    },
    locale: {
      type: String,
      default: "en",
      maxlength: 10,
    },
  },
  {
    timestamps: true,
  },
);

subscriberSchema.index({ createdAt: -1 });

const Subscriber =
  mongoose.models.Subscriber ||
  mongoose.model("Subscriber", subscriberSchema);

export default Subscriber;