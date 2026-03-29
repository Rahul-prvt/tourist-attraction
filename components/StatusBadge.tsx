interface StatusBadgeProps {
  status: boolean;
  large?: boolean;
}

export default function StatusBadge({ status, large = false }: StatusBadgeProps) {
  const baseClasses = "inline-flex items-center gap-1.5 font-black uppercase tracking-widest border-2 border-black";
  const sizeClasses = large ? "px-4 py-2 text-base" : "px-2.5 py-1 text-xs";
  const colorClasses = status
    ? "bg-green-400 text-black"
    : "bg-red-500 text-white";

  return (
    <span className={`${baseClasses} ${sizeClasses} ${colorClasses}`}>
      <span
        className={`w-2 h-2 rounded-full border border-current ${
          status ? "bg-black" : "bg-white"
        }`}
      />
      {status ? "OPEN" : "CLOSED"}
    </span>
  );
}
