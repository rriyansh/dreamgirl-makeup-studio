"use client";

import { ArrowRight, CalendarCheck, MessageCircle, Pencil, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import "./booking-form.css";

export const bookingServices = [
  "Bridal Makeup",
  "Party Glam",
  "Nail Extensions & Art",
  "Hair Styling & Spa",
  "Skincare & Facial",
] as const;

type BookingFields = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  notes: string;
};
type BookingField = keyof BookingFields;
type BookingErrors = Partial<Record<BookingField, string>>;
type BookingFormProps = { initialService?: string; idPrefix?: string };

const phoneHref = "tel:+918273503801";
const whatsappBase = "https://wa.me/918273503801";
const istZone = "Asia/Kolkata";
const slotMinutes = Array.from({ length: 19 }, (_, index) => 630 + index * 30);
const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: istZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

function studioNow() {
  const parts = dateFormatter.formatToParts(new Date());
  const part = (name: Intl.DateTimeFormatPartTypes) =>
    parts.find((item) => item.type === name)?.value ?? "";
  return {
    year: Number(part("year")),
    month: Number(part("month")),
    day: Number(part("day")),
    date: [part("year"), part("month"), part("day")].join("-"),
    minutes: Number(part("hour")) * 60 + Number(part("minute")),
  };
}

function dateKey(year: number, month: number, day: number) {
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
}

function dateRange(now: ReturnType<typeof studioNow>) {
  return {
    min: now.date,
    max: dateKey(now.year, now.month, now.day + 365),
  };
}

function slotValue(minutes: number) {
  return [Math.floor(minutes / 60), minutes % 60].map((field) => String(field).padStart(2, "0")).join(":");
}

function slotLabel(value: string) {
  const [hour, minute] = value.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;
}

function dateLabel(value: string) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", dateStyle: "long" })
    .format(new Date(`${value}T00:00:00Z`));
}

function supportedSlots(date: string, now: ReturnType<typeof studioNow>) {
  return slotMinutes
    .filter((minutes) => date !== now.date || minutes > now.minutes)
    .map(slotValue);
}

function normalizePhone(value: string) {
  const input = value.trim();
  if (!/^[+\d ()-]+$/.test(input)) return null;
  const number = input.replace(/[ ()-]/g, "");
  return /^(?:\+91|0091|91|0)?[6-9]\d{9}$/.test(number) ? `+91${number.slice(-10)}` : null;
}

function whatsappHref(booking: BookingFields) {
  const message = [
    "Hello Dream Girl Makeup & Studio, I’d like to request an appointment.",
    "",
    `Name: ${booking.name}`,
    `Mobile: ${booking.phone}`,
    `Service: ${booking.service}`,
    `Preferred time: ${dateLabel(booking.date)}, ${slotLabel(booking.time)} IST`,
    ...(booking.notes ? [`Notes: ${booking.notes}`] : []),
    "",
    "Could you confirm availability and the price?",
  ].join("\n");
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}

function validate(fields: BookingFields, now: ReturnType<typeof studioNow>): BookingErrors {
  const errors: BookingErrors = {};
  const range = dateRange(now);
  if (fields.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!normalizePhone(fields.phone)) errors.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!bookingServices.some((service) => service === fields.service)) errors.service = "Choose a service category.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fields.date) || fields.date < range.min || fields.date > range.max) {
    errors.date = "Choose a future appointment date within the next year.";
  }
  if (!supportedSlots(fields.date, now).includes(fields.time)) errors.time = fields.date === now.date && supportedSlots(fields.date, now).length === 0
    ? "No times remain today. Choose a later date."
    : "Choose a future time between 10:30 AM and 7:30 PM IST.";
  return errors;
}

export function BookingForm({ initialService = "", idPrefix }: BookingFormProps = {}) {
  const id = useId();
  const prefix = idPrefix || id;
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLHeadingElement>(null);
  const submitFailed = useRef(false);
  const [now, setNow] = useState<ReturnType<typeof studioNow> | null>(null);
  const [review, setReview] = useState<BookingFields | null>(null);
  const [touched, setTouched] = useState<Partial<Record<BookingField, boolean>>>({});
  const [fields, setFields] = useState<BookingFields>({
    name: "", phone: "", service: initialService, date: "", time: "", notes: "",
  });

  useEffect(() => {
    setNow(studioNow());
    const timer = window.setInterval(() => setNow(studioNow()), 15_000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (bookingServices.some((service) => service === initialService)) {
      setFields((current) => ({ ...current, service: initialService }));
      setReview(null);
    }
  }, [initialService]);

  const errors = now ? validate(fields, now) : {};
  const range = now ? dateRange(now) : undefined;
  const slots = fields.date && now ? supportedSlots(fields.date, now) : [];
  const fieldId = (field: BookingField) => `${prefix}-${field}`;
  const visibleError = (field: BookingField) => touched[field] ? errors[field] : undefined;

  function setField(field: BookingField, value: string) {
    setFields((current) => ({
      ...current,
      [field]: value,
      ...(field === "date" ? { time: "" } : {}),
    }));
    if (field === "date") setTouched((current) => ({ ...current, time: false }));
  }

  function fieldProps(field: BookingField, hint?: string) {
    const error = visibleError(field);
    return {
      id: fieldId(field),
      value: fields[field],
      "aria-invalid": error ? true : undefined,
      "aria-describedby": [hint, error ? `${fieldId(field)}-error` : undefined].filter(Boolean).join(" ") || undefined,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
        setField(field, event.target.value),
      onBlur: () => setTouched((current) => ({
        ...current,
        [field]: field !== "time" || submitFailed.current || Boolean(fields.date),
      })),
    };
  }

  function errorMessage(field: BookingField) {
    const error = visibleError(field);
    return error ? <span className="appointment-error" id={`${fieldId(field)}-error`}>{error}</span> : null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const current = studioNow();
    const issues = validate(fields, current);
    setNow(current);
    const first = Object.keys(issues)[0] as BookingField | undefined;
    if (first) {
      submitFailed.current = true;
      setTouched({ name: true, phone: true, service: true, date: true, time: true });
      window.requestAnimationFrame(() => {
        const invalid = document.getElementById(fieldId(first));
        if (invalid instanceof HTMLElement) invalid.focus();
      });
      return;
    }
    setReview({ ...fields, name: fields.name.trim(), phone: normalizePhone(fields.phone)!, notes: fields.notes.trim() });
    window.requestAnimationFrame(() => summaryRef.current?.focus());
  }

  if (review) {
    return (
      <div className="appointment-review">
        <h3 tabIndex={-1} ref={summaryRef}><CalendarCheck size={20} aria-hidden="true" /> Appointment details ready</h3>
        <p>Review the details below, then open WhatsApp and tap Send. Your preferred time is not reserved until the studio confirms availability and price.</p>
        <dl>
          <div><dt>Full name</dt><dd>{review.name}</dd></div>
          <div><dt>Phone number</dt><dd>{review.phone}</dd></div>
          <div><dt>Service</dt><dd>{review.service}</dd></div>
          <div><dt>Preferred time</dt><dd>{dateLabel(review.date)} at {slotLabel(review.time)} IST</dd></div>
          {review.notes && <div className="appointment-wide"><dt>Notes</dt><dd>{review.notes}</dd></div>}
        </dl>
        <div className="appointment-actions">
          <a className="studio-button" href={whatsappHref(review)} target="_blank" rel="noopener noreferrer" onClick={(event) => {
            const current = studioNow();
            if (Object.keys(validate(review, current)).length === 0) return;
            event.preventDefault();
            setNow(current);
            setReview(null);
            setTouched((previous) => ({ ...previous, date: true, time: true }));
            window.requestAnimationFrame(() => document.getElementById(fieldId("date"))?.focus());
          }}><MessageCircle size={18} aria-hidden="true" /> Open WhatsApp</a>
          <button className="studio-button" type="button" onClick={() => {
            setReview(null);
            window.requestAnimationFrame(() => formRef.current?.querySelector<HTMLInputElement>("input")?.focus());
          }}><Pencil size={18} aria-hidden="true" /> Edit details</button>
        </div>
        <p className="appointment-hint appointment-privacy">Opening WhatsApp shares the draft with WhatsApp. The studio only receives it after you send it. Read our <Link href="/privacy">Privacy Policy</Link> or <a href={phoneHref}><Phone size={14} aria-hidden="true" /> call the studio</a>.</p>
      </div>
    );
  }

  return (
    <form className="appointment-form" ref={formRef} onSubmit={handleSubmit} noValidate aria-label="Prepare your appointment">
      <div className="appointment-field">
        <label htmlFor={fieldId("name")}>Full name</label>
        <input {...fieldProps("name")} autoComplete="name" maxLength={100} placeholder="Your full name" required />
        {errorMessage("name")}
      </div>
      <div className="appointment-field">
        <label htmlFor={fieldId("phone")}>Phone / WhatsApp number</label>
        <div className="appointment-phone">
          <span aria-hidden="true">+91</span>
          <input {...fieldProps("phone", `${prefix}-phone-hint`)} type="tel" inputMode="tel" autoComplete="tel-national" maxLength={24} onBlur={() => {
            const normalized = normalizePhone(fields.phone);
            if (normalized) setField("phone", normalized.slice(3));
            setTouched((previous) => ({ ...previous, phone: true }));
          }} required />
        </div>
        <span className="appointment-hint" id={`${prefix}-phone-hint`}>Enter your 10-digit Indian mobile number.</span>
        {errorMessage("phone")}
      </div>
      <div className="appointment-field appointment-wide">
        <label htmlFor={fieldId("service")}>Service category</label>
        <select {...fieldProps("service")} required>
          <option value="">Select a service</option>
          {bookingServices.map((service) => <option key={service} value={service}>{service}</option>)}
        </select>
        {errorMessage("service")}
      </div>
      <div className="appointment-field">
        <label htmlFor={fieldId("date")}>Preferred date</label>
        <input {...fieldProps("date")} type="date" min={range?.min} max={range?.max} required />
        {errorMessage("date")}
      </div>
      <div className="appointment-field">
        <label htmlFor={fieldId("time")}>Preferred time (IST)</label>
        <select {...fieldProps("time", `${prefix}-time-hint`)} required disabled={slots.length === 0}>
          <option value="">{fields.date ? (slots.length ? "Select a time" : "No times left today") : "Choose a date first"}</option>
          {slots.map((slot) => <option key={slot} value={slot}>{slotLabel(slot)}</option>)}
        </select>
        <span className="appointment-hint" id={`${prefix}-time-hint`}>{fields.date && slots.length === 0 ? "Choose a later date." : "10:30 AM to 7:30 PM IST. Availability is confirmed by the studio."}</span>
        {errorMessage("time")}
      </div>
      <div className="appointment-field appointment-wide">
        <label htmlFor={fieldId("notes")}>Notes <span className="appointment-hint">(optional)</span></label>
        <textarea {...fieldProps("notes", `${prefix}-notes-hint`)} maxLength={400} rows={3} />
        <span className="appointment-hint" id={`${prefix}-notes-hint`}>Add styling or scheduling preferences only. Do not enter sensitive information.</span>
      </div>
      <div className="appointment-actions appointment-wide">
        <button className="studio-button" type="submit" disabled={!now}>Review appointment <ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </form>
  );
}
