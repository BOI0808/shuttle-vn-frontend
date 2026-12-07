"use client";

import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/Button";
import { USER_ROLE_LABEL } from "@/config/app";
import { useMyBookings } from "@/hooks/useBooking";
import { useAuthStore } from "@/stores/auth.store";
import { formatCurrency } from "@/utils";
import styles from "./profile.module.css";

export function ProfileSidebar() {
  const user = useAuthStore((state) => state.user);
  const fileInput = useRef<HTMLInputElement>(null);
  const [avatarFile, setAvatarFile] = useState<File>();
  const [avatarPreview, setAvatarPreview] = useState<string>();

  useEffect(() => {
    if (!avatarFile) return;
    const url = URL.createObjectURL(avatarFile);
    setAvatarPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [avatarFile]);

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (file) setAvatarFile(file);
    event.currentTarget.value = "";
  }

  const fullName = user?.fullName?.trim() || "Người dùng";
  const initials = Array.from(fullName)[0]?.toLocaleUpperCase("vi") || "N";
  const role = user ? USER_ROLE_LABEL[user.role] : "Khách hàng";

  return (
    <aside aria-label="Tóm tắt tài khoản" className={`${styles.panel} ${styles.summary}`}>
      <div className={styles.identity}>
        <div className={styles.avatar}>
          {avatarPreview ? (
            // The selected file is a local object URL.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={avatarPreview}
              src={avatarPreview}
              alt="Ảnh đại diện xem trước"
              onLoad={(event) => { event.currentTarget.dataset.loaded = ""; }}
            />
          ) : (
            <span aria-hidden="true">{initials}</span>
          )}
        </div>
        <div className="min-w-0">
          <p className={styles.accountName}>{fullName}</p>
          <p className={styles.hint}>{role}</p>
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        aria-describedby="profile-avatar-note"
        onClick={() => fileInput.current?.click()}
      >
        Chọn ảnh xem trước
      </Button>
      <span id="profile-avatar-note" className="sr-only">Ảnh chỉ dùng để xem trước trên thiết bị này.</span>
      <input ref={fileInput} type="file" accept="image/*" hidden onChange={handleAvatarChange} />
    </aside>
  );
}

export function ProfileBookingStats() {
  const { data, isError } = useMyBookings();
  const bookings = data?.items ?? [];
  const completed = bookings.filter((booking) => booking.status === "Completed");
  const cancelled = bookings.filter((booking) => booking.status === "Cancelled");
  const completedCost = completed.reduce((sum, booking) => sum + booking.totalCost, 0);

  return (
    <section aria-labelledby="profile-stats-title" className={`${styles.panel} ${styles.stats}`}>
      <h2 id="profile-stats-title">Thống kê đặt sân</h2>
      {isError ? (
        <p role="status" className={styles.hint} data-ui-motion="notice">Chưa tải được thống kê đặt sân.</p>
      ) : !data ? (
        <p role="status" className={styles.hint}>Đang tải thống kê đặt sân…</p>
      ) : (
        <>
          <dl className={styles.statsList}>
            <div><dt>Tổng lượt đặt</dt><dd>{bookings.length}</dd></div>
            <div><dt>Hoàn thành</dt><dd>{completed.length}</dd></div>
            <div><dt>Đã hủy</dt><dd>{cancelled.length}</dd></div>
            <div><dt>Chi phí đơn hoàn thành</dt><dd>{formatCurrency(completedCost)}</dd></div>
          </dl>
          {data.totalCount > bookings.length && <p className={styles.hint}>Tính theo các đơn đã tải.</p>}
        </>
      )}
    </section>
  );
}
