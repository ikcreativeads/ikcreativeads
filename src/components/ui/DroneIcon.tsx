// lucide-react 0.468 nie ma ikony drona — rysunek w tej samej konwencji (24×24, obrys currentColor)
export default function DroneIcon({ className, strokeWidth = 2 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="8" y="11" width="8" height="5" rx="1.5" />
      <path d="M8 13.5H4.5V9M16 13.5h3.5V9M1.5 8h6M16.5 8h6M12 16v1" />
      <circle cx="12" cy="19" r="1.75" />
    </svg>
  );
}
