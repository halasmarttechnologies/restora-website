/**
 * Booking: when treatments can start, what they cost, checking what a visitor chose and typed,
 * and writing it up as a WhatsApp message to Restora. Nothing here stores or sends data; the
 * visitor sends the message from their own WhatsApp.
 */
export { bookingMessage, bookingReference, whatsappLink } from "./message";
export { formatAed, isOfferActive, quote, type Quote } from "./pricing";
export {
  addDays,
  bookableDates,
  dayParts,
  formatBookingDate,
  formatTime,
  isBookable,
  isIsoDate,
  parseTime,
  startTimes,
  timeParam,
  uaeClock,
  type UaeClock,
} from "./schedule";
export {
  findService,
  getBookingSelection,
  serviceSlug,
  type BookingParams,
  type BookingSelection,
} from "./selection";
export { characterCount, cleanLine, cleanParagraph } from "./text";
export {
  BOOKING_LIMITS,
  validateBooking,
  type Booking,
  type BookingErrors,
  type BookingField,
  type BookingInput,
} from "./validate";
