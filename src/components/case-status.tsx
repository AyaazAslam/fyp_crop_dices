import { CaseStatus } from "@/types/domain";
import { StatusBadge } from "@/components/ui";

export function CaseStatusBadge({ status }: { status: CaseStatus }) {
  if (status === "Closed") return <StatusBadge value={status} tone="success" />;
  if (status === "Advised") return <StatusBadge value={status} tone="neutral" />;
  if (status === "In Review") return <StatusBadge value={status} tone="warn" />;
  return <StatusBadge value={status} tone="danger" />;
}
