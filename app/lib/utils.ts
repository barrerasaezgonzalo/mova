export function formatDate(date: string | null): string {
  if (!date) return "";
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}

export function getOverdueDays(date: string | null): number {
  if (!date) return 0;
  const today = new Date();
  const dueDate = new Date(`${date}T00:00:00`);
  today.setHours(0, 0, 0, 0);
  const diff = today.getTime() - dueDate.getTime();
  return diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0;
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "object" && error !== null) {
    const record = error as { message?: string; code?: string; details?: string };
    return (
      [record.code, record.message, record.details]
        .filter((part): part is string => Boolean(part))
        .join(" | ") || "Unknown error"
    );
  }
  return String(error);
}
