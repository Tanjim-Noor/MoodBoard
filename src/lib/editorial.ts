import { format, formatDistanceStrict } from "date-fns";
import type { NewsSource, Story } from "../content/schema";

export function formatAbsoluteDate(value: string) {
  return format(new Date(value), "d MMMM yyyy");
}

export function formatRelativeDate(value: string, now = new Date()) {
  return formatDistanceStrict(new Date(value), now, { addSuffix: true });
}

export function formatSourceRole(role: NewsSource["sourceRole"]) {
  return role.replaceAll("-", " ");
}

export function storyStatusLabel(status: Story["status"]) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function isArchivedSnapshot(snapshotId: string, today = new Date()) {
  const localDate = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
    .map((part, index) => (index === 0 ? String(part) : String(part).padStart(2, "0")))
    .join("-");
  return snapshotId.slice(0, 10) < localDate;
}
