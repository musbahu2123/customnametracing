export function getSiteUrl() {
  const url = new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.customnametracing.com",
  );
  if (url.hostname === "customnametracing.com") {
    url.hostname = "www.customnametracing.com";
  }
  return url.origin;
}
