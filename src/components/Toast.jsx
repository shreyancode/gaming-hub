import { useEffect } from "react";

const icons = {
  success: "✅",
  info: "ℹ️",
  warning: "🗑️",
};

const Toast = ({ toast, clearToast }) => {
  useEffect(() => {
    if (!toast) return;
    console.log("Toast shown:", toast);
    const id = setTimeout(() => clearToast(), 3000);
    return () => clearTimeout(id);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div className={`toast ${toast.type || "info"}`} role="status" aria-live="polite">
      <div className="toast-icon">{icons[toast.type] || "🔔"}</div>
      <div className="toast-message">{toast.message}</div>
    </div>
  );
};

export default Toast;
