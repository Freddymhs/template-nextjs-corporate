"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CONTACT_EMAIL } from "@/constants/site";

type FormState = "idle" | "submitting" | "success" | "error";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const EMPTY_FORM: FormData = { name: "", email: "", phone: "", message: "" };
// Replace with a real fetch call. This simulates network latency for UI state testing.
const MOCK_SUBMIT_DELAY_MS = 1200;

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(EMPTY_FORM);
  const [status, setStatus] = useState<FormState>("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    try {
      // TODO: replace with real endpoint — await fetch("/api/contact", { method: "POST", body: JSON.stringify(formData) })
      await new Promise((resolve) => setTimeout(resolve, MOCK_SUBMIT_DELAY_MS));
      setStatus("success");
      setFormData(EMPTY_FORM);
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">✅</div>
        <h3 className="text-xl font-semibold text-slate-900">¡Mensaje enviado!</h3>
        <p className="mt-2 text-slate-600">
          Te respondemos en menos de 24 horas a{" "}
          <span className="font-medium">{formData.email || "tu email"}</span>.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm text-indigo-600 hover:underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
            Nombre *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Juan Pérez"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder={CONTACT_EMAIL}
            className="w-full px-4 py-3 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
          Teléfono
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="+54 11 1234-5678"
          className="w-full px-4 py-3 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
          Mensaje *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Contanos sobre tu proyecto..."
          className="w-full px-4 py-3 rounded-lg border border-slate-300 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600">
          Ocurrió un error. Intentá de nuevo o escribinos a{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}

      <Button type="submit" disabled={status === "submitting"} size="lg" className="w-full">
        {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
      </Button>
    </form>
  );
}
