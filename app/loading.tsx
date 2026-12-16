import { Mark } from "@/components/Logo";

export default function Loading() {
  return (
    <div className="grid min-h-svh place-items-center" role="status">
      <Mark className="waiting w-24" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
