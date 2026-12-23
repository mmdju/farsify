export function formatDate(dateString: string, locale: "en" | "fa" = "fa") {
  return new Date(`${dateString}T00:00:00Z`).toLocaleDateString(
    locale === "fa" ? "fa-IR" : "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }
  );
}
