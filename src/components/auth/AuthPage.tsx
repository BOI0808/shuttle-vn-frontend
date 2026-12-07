import Link from "next/link";
import type { ReactNode } from "react";
import styles from "@/app/(auth)/auth.module.css";

interface AuthPageProps {
  route: "login" | "register" | "set-password";
  title: string;
  description: string;
  intro: {
    title: string;
    description: string;
    detailTitle: string;
    detail: string;
  };
  children: ReactNode;
  navigation?: { prompt: string; href: string; label: string };
  note: string;
}

export function AuthPage({
  route, title, description, intro, children, navigation, note,
}: AuthPageProps) {
  return (
    <main className={styles.page}>
      <div className={styles.card} data-route={route} data-ui-motion="entrance">
        <div className={styles.cardHeader}>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {children}
        {navigation && (
          <div className={styles.navigation}>
            <p>{navigation.prompt}</p>
            <Link className={styles.navigationLink} href={navigation.href}>
              {navigation.label}
            </Link>
          </div>
        )}
        <p className={styles.note}>{note}</p>
      </div>
      <div className={styles.intro} data-ui-motion="entrance">
        <h2 className={styles.introTitle}>{intro.title}</h2>
        <p>{intro.description}</p>
        <div className={styles.introDetails}>
          <h3>{intro.detailTitle}</h3>
          <p>{intro.detail}</p>
        </div>
      </div>
    </main>
  );
}
