export function buildWhatsappLink(number: string, message: string) {
  const digits = number.replace(/[^\d]/g, "").replace(/^00/, "");
  if (!digits) return "";
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function inquiryMessage(title: string) {
  return `Hello FAMOUS GRAPHICS, I saw your project ${title} on your portfolio and I would like to request a similar design. Please provide more information.`;
}

export function generalMessage() {
  return "Hello FAMOUS GRAPHICS, I would like to discuss a design project. Please provide more information.";
}
