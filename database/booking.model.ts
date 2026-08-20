import { Document, Model, Schema, Types, model, models } from "mongoose";
import Event from "./event.model";

/**
 * TypeScript interface representing a Booking document.
 */
export interface IBooking {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export type BookingDocument = Document & IBooking;

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event ID reference is required"],
      index: true, // Indexed for optimized querying of bookings by event
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
  },
  {
    timestamps: true,
  }
);

/**
 * Pre-save middleware to verify referential integrity:
 * Ensures the target Event exists in the database before saving the booking.
 */
bookingSchema.pre("save", async function () {
  if (this.isModified("eventId")) {
    const EventModel = models.Event || Event;
    const eventExists = await EventModel.exists({ _id: this.eventId });

    if (!eventExists) {
      throw new Error(`Referenced event with ID '${this.eventId.toString()}' does not exist.`);
    }
  }
});

// Reuse existing model across Next.js hot reloads or instantiate a new one
const Booking: Model<IBooking> = models.Booking || model<IBooking>("Booking", bookingSchema);

export default Booking;
