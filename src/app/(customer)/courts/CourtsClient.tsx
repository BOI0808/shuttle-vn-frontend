"use client";

import { useEffect, useState } from "react";
import { CourtGrid } from "@/components/court/CourtGrid";
import customerStyles from "@/components/layout/customer.module.css";
import { Button } from "@/components/ui/Button";
import { CustomDatePicker } from "@/components/ui/CustomDatePicker";
import { cn, getTodayVN } from "@/utils";
import styles from "./courts.module.css";

export default function CourtsClient() {
  const [date, setDate] = useState("");

  useEffect(() => {
    setDate(getTodayVN());
  }, []);

  return (
    <div className={cn(customerStyles.container, styles.page)}>
      <h1>Đặt sân cầu lông</h1>
      <p>Chọn ngày và khung giờ phù hợp. Giá được báo trực tiếp từ hệ thống.</p>

      <div className={styles.dateControls}>
        <CustomDatePicker
          value={date}
          onChange={setDate}
          className={styles.datePicker}
          variant="customer"
          disabled={!date}
          monthLabelClassName={styles.monthLabel}
        />
        <Button type="button" variant="ghost" data-ui-motion="tab" className="active:scale-100" onClick={() => setDate(getTodayVN())}>
          Hôm nay
        </Button>
      </div>

      {date && <CourtGrid date={date} variant="customer" />}
    </div>
  );
}
