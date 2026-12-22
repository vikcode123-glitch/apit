interface Props {
  status: "UP" | "DOWN";
}

export default function StatusBadge({
  status
}: Props) {
  return (
    <span
      className={`status-badge ${status.toLowerCase()}`}
    >
      ● {status}
    </span>
  );
}