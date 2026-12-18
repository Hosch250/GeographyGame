import { useEffect, useState } from "react";

const PHONE = "(max-width: 599.98px)";

/** Whether the screen is phone-sized, kept up to date as it's resized or rotated. */
export function useIsPhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const onChange = () => setPhone(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return phone;
}
