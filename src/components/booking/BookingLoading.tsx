import styles from "./reservation.module.css";

export function BookingLoading({ title }: { title: string }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.routeStatus} role="status">Đang tải thông tin đặt sân…</p>
    </div>
  );
}
