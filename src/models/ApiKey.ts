// src/models/ApiKey.ts
import mongoose from "mongoose";

const apiKeySchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    keyHash: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    prefix: {
      type: String,
      required: true,
      index: true,
    },
    scopes: {
      type: [String],
      default: [],
    },
    createdBy: {
      type: String,
      required: true,
    },
    notes: {
      type: String,
      default: "",
      maxlength: 500,
    },
    usageCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    lastUsedAt: {
      type: Date,
      default: null,
    },
    revokedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

// Hot lookup: active key by hash
apiKeySchema.index({ revokedAt: 1, keyHash: 1 });

const ApiKey =
  mongoose.models.ApiKey || mongoose.model("ApiKey", apiKeySchema);

export default ApiKey;