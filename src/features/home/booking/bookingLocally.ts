import { records } from "../../../lib/blocks/records";
import type { Booking } from "./booking";

/** Every booking the person may read, listed once: the gateway's filter drops rows, so the day and room are taken from the list. */
export const bookingRecords = records<Booking>("Booking", ["whatItIsFor", "room", "date", "fromTime", "toTime"]);
