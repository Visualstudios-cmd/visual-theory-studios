/** Keep the active filter in the address so a filtered view can be shared. */
export function readParam(key: string) {
  return new URLSearchParams(window.location.search).get(key);
}
export function writeParam(key: string, value: string | null) {
  const url = new URL(window.location.href);
  if (value) url.searchParams.set(key, value);
  else url.searchParams.delete(key);
  window.history.replaceState(null, "", url);
}
