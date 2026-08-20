import { Document, Model, Schema, model, models } from "mongoose";

/**
 * TypeScript interface representing an Event document.
 */
export interface IEvent {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type EventDocument = Document & IEvent;

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      index: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Event description is required"],
      trim: true,
    },
    overview: {
      type: String,
      required: [true, "Event overview is required"],
      trim: true,
    },
    image: {
      type: String,
      required: [true, "Event image URL is required"],
      trim: true,
    },
    venue: {
      type: String,
      required: [true, "Event venue is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Event location is required"],
      trim: true,
    },
    date: {
      type: String,
      required: [true, "Event date is required"],
      trim: true,
    },
    time: {
      type: String,
      required: [true, "Event time is required"],
      trim: true,
    },
    mode: {
      type: String,
      required: [true, "Event mode is required"],
      trim: true,
    },
    audience: {
      type: String,
      required: [true, "Event target audience is required"],
      trim: true,
    },
    agenda: {
      type: [String],
      required: [true, "Event agenda is required"],
      validate: {
        validator: (items: string[]): boolean => Array.isArray(items) && items.length > 0,
        message: "Agenda must contain at least one item",
      },
    },
    organizer: {
      type: String,
      required: [true, "Event organizer is required"],
      trim: true,
    },
    tags: {
      type: [String],
      required: [true, "Event tags are required"],
      validate: {
        validator: (items: string[]): boolean => Array.isArray(items) && items.length > 0,
        message: "Tags must contain at least one item",
      },
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Pre-save middleware to:
 * 1. Auto-generate a URL-friendly slug from title if modified or missing.
 * 2. Validate and normalize date to standard ISO 8601 string.
 * 3. Validate and normalize time to consistent 24-hour HH:mm format.
 */
eventSchema.pre("save", async function () {
  // 1. Slug Generation
  if (this.isModified("title") || !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "") // Remove non-alphanumeric/non-space/non-hyphen characters
      .replace(/[\s_-]+/g, "-") // Replace spaces and underscores with a single hyphen
      .replace(/^-+|-+$/g, ""); // Strip leading and trailing hyphens
  }

  // 2. Date Normalization (ISO 8601 validation)
  if (this.isModified("date")) {
    const parsedDate = new Date(this.date);
    if (isNaN(parsedDate.getTime())) {
      throw new Error("Invalid date format. Please provide a valid date string.");
    }
    this.date = parsedDate.toISOString();
  }

  // 3. Time Normalization (Consistent HH:mm 24-hour format)
  if (this.isModified("time")) {
    const timeRegex = /^(\d{1,2}):(\d{2})(?:\s*(AM|PM|am|pm))?$/i;
    const match = this.time.trim().match(timeRegex);

    if (!match) {
      throw new Error(
        "Invalid time format. Please provide a valid time (e.g., '09:00', '9:00 AM', '18:30')."
      );
    }

    let hours = parseInt(match[1], 10);
    const minutes = match[2];
    const modifier = match[3]?.toUpperCase();

    if (modifier === "PM" && hours < 12) {
      hours += 12;
    } else if (modifier === "AM" && hours === 12) {
      hours = 0;
    }

    if (hours < 0 || hours > 23 || parseInt(minutes, 10) < 0 || parseInt(minutes, 10) > 59) {
      throw new Error("Time values are out of valid range (00:00 - 23:59).");
    }

    this.time = `${hours.toString().padStart(2, "0")}:${minutes}`;
  }
});

// Reuse existing model across Next.js hot reloads or instantiate a new one
const Event: Model<IEvent> = models.Event || model<IEvent>("Event", eventSchema);

export default Event;
