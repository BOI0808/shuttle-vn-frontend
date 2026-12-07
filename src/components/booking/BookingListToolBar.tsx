"use client";

import { Input } from "@/components/ui/Input";
import { BOOKING_STATUS_LABEL } from "@/config/app";
import type { BookingStatus } from "@/types";
import styles from "./customer-booking.module.css";

export type BookingFilter = "all" | BookingStatus;
const FILTERS: BookingFilter[] = ["all", "Pending", "Confirmed", "Completed", "Cancelled"];

interface BookingListToolbarProps {
  activeTab: BookingFilter;
  onTabChange: (tab: BookingFilter) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

export function BookingListToolbar({ activeTab, onTabChange, search, onSearchChange }: BookingListToolbarProps) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.filters} role="group" aria-label="Lọc theo trạng thái đặt sân">
        {FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            className={styles.filter}
            data-ui-motion="tab"
            aria-pressed={activeTab === status}
            onClick={() => onTabChange(status)}
          >
            {status === "all" ? "Tất cả" : BOOKING_STATUS_LABEL[status]}
          </button>
        ))}
      </div>
      <div role="search">
        <label htmlFor="booking-history-search" className="sr-only">Tìm theo mã đặt sân</label>
        <Input
          id="booking-history-search"
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Tìm theo mã đặt sân"
          className="text-base sm:text-sm"
          icon={<span className="material-symbols-outlined text-[18px]" aria-hidden="true">search</span>}
        />
      </div>
    </div>
  );
}
