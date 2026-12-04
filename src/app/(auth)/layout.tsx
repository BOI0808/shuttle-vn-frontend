import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./auth.module.css";
import racketIcon from "./racket.svg";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/courts" className={styles.brand}>
            <Image src={racketIcon} alt="" width={28} height={28} unoptimized />
            ShuttleVN
          </Link>
          <p className={styles.headerDescription}>Đặt sân cầu lông trực tuyến</p>
        </div>
      </header>
      {children}
    </div>
  );
}
