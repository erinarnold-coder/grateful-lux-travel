"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  tripDreams: z.string().min(10, "Please tell us a bit more"),
  howHeard: z.string().min(1, "Please select an option"),
  travelTiming: z.string().min(1, "When are you hoping to travel?"),
});

type FormData = z.infer<typeof schema>;

const labelClass = {
  display: "block",
  fontFamily: "var(--font-sans)" as const,
  fontSize: "0.7rem",
  fontWeight: 600,
  textTransform: "uppercase" as const,
  letterSpacing: "0.12em",
  color: "var(--color-navy)",
  marginBottom: "0.5rem",
};

const inputClass = {
  width: "100%",
  border: "1px solid var(--color-border)",
  background: "var(--color-white)",
  padding: "0.75rem 1rem",
  fontFamily: "var(--font-sans)" as const,
  fontSize: "0.95rem",
  color: "var(--color-navy)",
  minHeight: "44px",
  outline: "none",
  transition: "border-color 0.2s ease",
};

export default function IntakeForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setServerError("");
    try {
      const res = await fetch("https://formspree.io/f/erinarnold232@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email,
          phone: data.phone || "Not provided",
          "What kind of trip are you dreaming about?": data.tripDreams,
          "How did you hear about Grateful Travel?": data.howHeard,
          "When are you hoping to travel?": data.travelTiming,
          _replyto: data.email,
          _subject: `New inquiry from ${data.firstName} ${data.lastName}`,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        setServerError(
          "Something went wrong. Please email erin.arnold@fora.travel directly."
        );
      }
    } catch {
      setServerError(
        "Something went wrong. Please email erin.arnold@fora.travel directly."
      );
    }
  };

  if (submitted) {
    return (
      <div
        className="text-center py-16 px-8 card"
        style={{ background: "var(--color-white)" }}
      >
        <p
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            fontStyle: "italic",
            color: "var(--color-navy)",
            marginBottom: "1rem",
          }}
        >
          Thank you.
        </p>
        <p style={{ color: "var(--color-body)" }}>
          Erin will be in touch within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="card p-8 md:p-12 flex flex-col gap-6"
      style={{ background: "var(--color-white)" }}
      noValidate
    >
      {/* Name row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="firstName" style={labelClass}>
            First Name <span aria-hidden="true" style={{ color: "var(--color-teal)" }}>*</span>
          </label>
          <input
            id="firstName"
            type="text"
            autoComplete="given-name"
            style={inputClass}
            className="focus:border-[var(--color-teal)]"
            {...register("firstName")}
          />
          {errors.firstName && (
            <p className="mt-1 text-xs" style={{ color: "#b91c1c", fontFamily: "var(--font-sans)" }}>
              {errors.firstName.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="lastName" style={labelClass}>
            Last Name <span aria-hidden="true" style={{ color: "var(--color-teal)" }}>*</span>
          </label>
          <input
            id="lastName"
            type="text"
            autoComplete="family-name"
            style={inputClass}
            className="focus:border-[var(--color-teal)]"
            {...register("lastName")}
          />
          {errors.lastName && (
            <p className="mt-1 text-xs" style={{ color: "#b91c1c", fontFamily: "var(--font-sans)" }}>
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="email" style={labelClass}>
            Email <span aria-hidden="true" style={{ color: "var(--color-teal)" }}>*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            style={inputClass}
            className="focus:border-[var(--color-teal)]"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs" style={{ color: "#b91c1c", fontFamily: "var(--font-sans)" }}>
              {errors.email.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" style={labelClass}>
            Phone <span style={{ color: "var(--color-muted)", fontWeight: 400, textTransform: "none" }}>(optional)</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            style={inputClass}
            className="focus:border-[var(--color-teal)]"
            {...register("phone")}
          />
        </div>
      </div>

      {/* Trip dreams */}
      <div>
        <label htmlFor="tripDreams" style={labelClass}>
          What kind of trip are you dreaming about?{" "}
          <span aria-hidden="true" style={{ color: "var(--color-teal)" }}>*</span>
        </label>
        <textarea
          id="tripDreams"
          rows={5}
          style={{ ...inputClass, resize: "vertical", minHeight: "120px" }}
          className="focus:border-[var(--color-teal)]"
          placeholder="Tell us as much or as little as you'd like — destinations, timing, who's traveling, what matters most..."
          {...register("tripDreams")}
        />
        {errors.tripDreams && (
          <p className="mt-1 text-xs" style={{ color: "#b91c1c", fontFamily: "var(--font-sans)" }}>
            {errors.tripDreams.message}
          </p>
        )}
      </div>

      {/* How heard + timing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="howHeard" style={labelClass}>
            How did you hear about us?{" "}
            <span aria-hidden="true" style={{ color: "var(--color-teal)" }}>*</span>
          </label>
          <select
            id="howHeard"
            style={{ ...inputClass, appearance: "none", cursor: "pointer" }}
            className="focus:border-[var(--color-teal)]"
            {...register("howHeard")}
            defaultValue=""
          >
            <option value="" disabled>Select one...</option>
            <option value="Instagram">Instagram</option>
            <option value="Friend or family referral">Friend or family referral</option>
            <option value="Fora Travel">Fora Travel</option>
            <option value="Google search">Google search</option>
            <option value="Email newsletter">Email newsletter</option>
            <option value="Other">Other</option>
          </select>
          {errors.howHeard && (
            <p className="mt-1 text-xs" style={{ color: "#b91c1c", fontFamily: "var(--font-sans)" }}>
              {errors.howHeard.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="travelTiming" style={labelClass}>
            When are you hoping to travel?{" "}
            <span aria-hidden="true" style={{ color: "var(--color-teal)" }}>*</span>
          </label>
          <input
            id="travelTiming"
            type="text"
            style={inputClass}
            className="focus:border-[var(--color-teal)]"
            placeholder="e.g. Summer 2026, flexible..."
            {...register("travelTiming")}
          />
          {errors.travelTiming && (
            <p className="mt-1 text-xs" style={{ color: "#b91c1c", fontFamily: "var(--font-sans)" }}>
              {errors.travelTiming.message}
            </p>
          )}
        </div>
      </div>

      {serverError && (
        <p className="text-sm" style={{ color: "#b91c1c", fontFamily: "var(--font-sans)" }}>
          {serverError}
        </p>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary w-full"
          style={{ opacity: isSubmitting ? 0.7 : 1 }}
        >
          {isSubmitting ? "Sending..." : "Send My Inquiry"}
        </button>
      </div>
    </form>
  );
}
