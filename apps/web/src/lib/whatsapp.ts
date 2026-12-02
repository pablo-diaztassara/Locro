export const DEFAULT_WHATSAPP_MESSAGE =
  "Hola { locro. }, quiero coordinar una charla inicial para ordenar procesos en mi negocio.";

export function buildWhatsAppHref(
  message: string = DEFAULT_WHATSAPP_MESSAGE
): string {
  const baseUrl = (process.env.NEXT_PUBLIC_WHATSAPP_URL ?? "").trim();
  const encodedText = encodeURIComponent(message);

  if (!baseUrl) {
    return `https://wa.me/?text=${encodedText}`;
  }

  if (baseUrl.includes("text=")) {
    return baseUrl;
  }

  const separator = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separator}text=${encodedText}`;
}
