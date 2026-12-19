/* An icon link to a social network; hidden when the admin left that link empty. */
import { safeUrl } from "@/lib/site-helpers";

export function SocialLink({ C, name, label, icon, className }) {
  const url = C.social?.[name];
  if (!url) return null;
  const href = safeUrl(url);
  const ext = /^https?:/i.test(href) ? { target: "_blank", rel: "noopener" } : {};
  return <a href={href} className={className} aria-label={label} {...ext}><i className={icon} /></a>;
}
