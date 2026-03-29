export const PLACEHOLDER_EVENT_DATE = "2099-12-31T00:00:00+00:00";
export const PLACEHOLDER_EVENT_LOCATION = "TBA";

export function isPlaceholderEventDate(value?: string | null) {
  return !value || value === PLACEHOLDER_EVENT_DATE;
}

export function isPlaceholderEventLocation(value?: string | null) {
  if (!value) {
    return true;
  }

  return value.trim().toUpperCase() === PLACEHOLDER_EVENT_LOCATION;
}
