"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/utils";
import styles from "./customer-booking.module.css";

interface BookingLookupFormProps {
  onSubmit: (code: string, contact: string) => void;
  pending: boolean;
}

export function BookingLookupForm({ onSubmit, pending }: BookingLookupFormProps) {
  const [code, setCode] = useState("");
  const [contact, setContact] = useState("");
  const [error, setError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const normalized = code.trim().toUpperCase();
    if (!normalized.startsWith("DS-") || normalized.length < 4) {
      setError(normalized ? "Mã đặt sân phải bắt đầu bằng DS-, ví dụ DS-XXXXX." : "Nhập mã đặt sân.");
      formRef.current?.querySelector("input")?.focus();
      return;
    }
    setError("");
    onSubmit(normalized, contact.trim());
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className={cn(styles.surface, "space-y-4 p-4 sm:p-5")}>
      <div className="space-y-1.5">
        <label htmlFor="bookingCode" className="block text-sm font-semibold">Mã đặt sân <span aria-hidden="true">*</span></label>
        <Input
          id="bookingCode"
          value={code}
          onChange={(event) => { setCode(event.target.value.toUpperCase()); setError(""); }}
          type="text"
          required
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          placeholder="DS-XXXXX"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "lookup-code-error" : undefined}
          readOnly={pending}
          className={cn("text-base tabular-nums sm:text-sm", error && "border-status-danger")}
        />
        {error && <p id="lookup-code-error" role="alert" className="text-sm text-status-danger">{error}</p>}
      </div>
      <div className="space-y-1.5">
        <label htmlFor="contact" className="block text-sm font-semibold">
          Số điện thoại <span className="font-normal text-ink-secondary">(không bắt buộc)</span>
        </label>
        <Input
          id="contact"
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          type="tel"
          autoComplete="off"
          aria-describedby="lookup-contact-help"
          readOnly={pending}
          className="text-base sm:text-sm"
        />
        <p id="lookup-contact-help" className="text-sm text-ink-secondary">Nếu nhập, hãy dùng số điện thoại đã dùng khi đặt sân.</p>
      </div>
      <Button type="submit" loading={pending} icon="search" className="hover:translate-y-0 hover:shadow-none">
        {pending ? "Đang tra cứu…" : "Tra cứu đơn"}
      </Button>
    </form>
  );
}
