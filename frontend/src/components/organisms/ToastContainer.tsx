import { useEffect } from "react";

import {
  useDispatch,
  useSelector
} from "react-redux";

import type {
  RootState,
  AppDispatch
} from "../../app/store";

import {
  removeToast
} from "../../middleware/apiErrorMiddleware";

import type {
  Toast
} from "../../middleware/apiErrorMiddleware";

function ToastItem({ toast }: { toast: Toast }) {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      dispatch(removeToast(toast.id));
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [dispatch, toast.id]);

  return (
    <div
      className={`toast toast-${toast.type}`}
      role={
        toast.type === "error"
          ? "alert"
          : "status"
      }
    >
      <span aria-hidden="true">
        {toast.type === "error" ? "⚠" : "✓"}
      </span>

      <span>{toast.message}</span>

      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() =>
          dispatch(removeToast(toast.id))
        }
      >
        ×
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const toasts = useSelector(
    (state: RootState) => state.toast.items
  );

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
        />
      ))}
    </div>
  );
}