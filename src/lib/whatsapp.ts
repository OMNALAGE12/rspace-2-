/** Build a WhatsApp chat URL with a pre-filled draft message about a course */
export function waLink(courseName?: string): string {
  const phone = "919405511476";
  const base =
    "Hi Rspace Infotech! I want information about";
  const msg = courseName
    ? `${base} the *${courseName}* course. Please share details, fees, batch timing and free demo session info.`
    : `${base} your IT courses and free demo session. Please guide me.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
}

export const WA_GENERAL = waLink();
export const WA_AZURE = waLink("Azure Data Engineer with AI");
export const WA_AWS = waLink("AWS Data Engineer with AI");
export const WA_DEVOPS = waLink("DevOps Engineer with AI");
export const WA_QA = waLink("Automation Test Engineer with AI");
export const WA_BACKEND = waLink("Backend Developer with AI");
export const WA_SQL = waLink("SQL Developer with AI");
