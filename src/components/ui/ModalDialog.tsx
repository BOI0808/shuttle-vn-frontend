"use client";

import { useLayoutEffect, useRef } from "react";
import type { KeyboardEvent, ReactNode } from "react";

interface ModalDialogProps {
  children: ReactNode;
  className: string;
  titleId: string;
  onClose: () => void;
  initialFocus?: string;
  restoreFocus?: () => void;
  lockScroll?: boolean;
}

export function ModalDialog({
  children,
  className,
  titleId,
  onClose,
  initialFocus,
  restoreFocus,
  lockScroll,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    if (initialFocus) {
      dialog.querySelector<HTMLElement>(initialFocus)?.focus({ preventScroll: true });
    }
    if (lockScroll) document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      if (lockScroll) document.body.style.overflow = previousOverflow;
      restoreFocus?.();
    };
  }, [initialFocus, lockScroll, restoreFocus]);

  function wrapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab" || event.defaultPrevented) return;

    const dialog = event.currentTarget;
    const controls = [...dialog.querySelectorAll<HTMLElement>(
      "a[href], button, input, select, textarea, [tabindex]",
    )].filter((element) => (
      element.tabIndex >= 0 &&
      !element.matches(":disabled, input[type=hidden]") &&
      !element.closest("[inert]") &&
      element.getClientRects().length &&
      getComputedStyle(element).visibility === "visible"
    ));
    const first = controls[0];
    const last = controls.at(-1);
    const focused = document.activeElement;
    const edge = event.shiftKey ? first : last;

    // The native dialog makes the background inert. Wrap before Tab reaches browser chrome.
    if (focused === edge || focused === dialog || !controls.length) {
      event.preventDefault();
      (event.shiftKey ? last : first)?.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-ui-motion="lookup-dialog"
      className={`fixed inset-0 m-0 h-full max-h-none w-full max-w-none text-inherit open:flex backdrop:bg-transparent ${className}`}
      onKeyDown={wrapFocus}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
