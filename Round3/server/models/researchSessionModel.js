/**
 * Research Session Model
 * Stores research conversations and results for multi-turn interactions and analytics
 */

import mongoose from "mongoose";

const researchSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    conversationId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    query: {
      type: String,
      required: true,
    },
    userContext: {
      userId: String,
      name: String,
      careerInterests: [String],
      educationLevel: String,
      aptitudeScore: Number,
      subjects: [String],
      collegePref: String,
      location: String,
    },
    researchResult: {
      conversationId: String,
      query: String,
      research: String,
      draft: String,
      enhanced: String,
      sources: [
        {
          source: String,
          relevance: Number,
          snippet: String,
        },
      ],
      followupNeeded: Boolean,
      followupQuestion: String,
      processingTimeSeconds: Number,
      timestamp: String,
    },
    researchHistory: [
      {
        query: String,
        result: {
          conversationId: String,
          enhanced: String,
          followupNeeded: Boolean,
          followupQuestion: String,
          processingTimeSeconds: Number,
          timestamp: String,
        },
        timestamp: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    feedback: {
      rating: {
        type: Number,
        min: 1,
        max: 5,
      },
      comment: String,
    },
    timestamp: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for efficient queries
researchSessionSchema.index({ userId: 1, timestamp: -1 });
researchSessionSchema.index({ conversationId: 1, userId: 1 });

const ResearchSession = mongoose.model("ResearchSession", researchSessionSchema);

export default ResearchSession;
