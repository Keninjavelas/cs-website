const WEBSITE_MARKER = "[event_website]";

export function extractEventWebsite(description: string | null | undefined) {
  if (!description) {
    return { cleanDescription: "", websiteUrl: "" };
  }

  const lines = description.split("\n");
  let websiteUrl = "";
  const cleanLines: string[] = [];

  for (const line of lines) {
    if (line.startsWith(WEBSITE_MARKER)) {
      websiteUrl = line.replace(WEBSITE_MARKER, "").trim();
      continue;
    }
    cleanLines.push(line);
  }

  return {
    cleanDescription: cleanLines.join("\n").trim(),
    websiteUrl,
  };
}

export function injectEventWebsite(
  description: string,
  websiteUrl?: string | null
) {
  const normalizedDescription = extractEventWebsite(description).cleanDescription;
  const normalizedUrl = websiteUrl?.trim() || "";

  if (!normalizedUrl) {
    return normalizedDescription;
  }

  return `${normalizedDescription}\n\n${WEBSITE_MARKER}${normalizedUrl}`.trim();
}
