// Builds the RSVP email (subject + plain text + HTML).
// Email clients ignore most modern CSS, so this uses tables and inline styles only.

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Wedding palette: luminous silk ivory, soft nude & champagne gold.
const ESPRESSO = "#43342a";
const MUTED = "#95806f";
const NUDE = "#f1e7dc";
const PAPER = "#ffffff";
const HEADER = "#faf7f2";
const CHAMPAGNE = "#bfa07a";
const LINE = "#e6d6c6";
// "Traditional Arabic" is left out on purpose: on Windows it draws far smaller than its size says.
const SERIF = "'Geeza Pro', Tahoma, Arial, sans-serif";

// The wedding is in Oman, so the time is shown as it is there.
const formatDate = (date) =>
  `${new Intl.DateTimeFormat("ar-EG", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Muscat" }).format(date)} (بتوقيت عُمان)`;

const row = (label, valueHtml) => `
  <tr>
    <td style="padding:14px 0;border-bottom:1px solid ${LINE};width:38%;vertical-align:top;font:15px ${SERIF};color:${MUTED};">${label}</td>
    <td style="padding:14px 0;border-bottom:1px solid ${LINE};vertical-align:top;font:16px ${SERIF};color:${ESPRESSO};">${valueHtml}</td>
  </tr>`;

// The guest's words get the full width; beside a label they would be squeezed on a phone.
const messageRow = (blockHtml) => `
  <tr>
    <td colspan="2" style="padding:14px 0;border-bottom:1px solid ${LINE};font:15px ${SERIF};color:${MUTED};">الرسالة${blockHtml}</td>
  </tr>`;

const dash = `<span style="color:#c9bba7;">—</span>`;

export const buildRsvpEmail = ({ name, attending, plusOne, message, siteUrl, receivedAt = new Date() }) => {
  const yes = attending === true;
  const guests = yes ? 1 + (plusOne ? 1 : 0) : 0;
  const when = formatDate(receivedAt);

  const subjectName = name.replace(/\s+/g, " ");
  const subject = yes
    ? `تأكيد حضور: ${subjectName}${guests > 1 ? " مع مرافق" : ""}`
    : `اعتذار عن الحضور: ${subjectName}`;

  const badge = yes
    ? `<span style="display:inline-block;padding:6px 14px;border-radius:999px;background:#e3ead8;color:#2f5a2a;font:bold 13px ${SERIF};">✓ سيحضر</span>`
    : `<span style="display:inline-block;padding:6px 14px;border-radius:999px;background:#f3dcd7;color:#8a3a2e;font:bold 13px ${SERIF};">✕ يعتذر عن الحضور</span>`;

  const messageBlock = message
    ? `<div dir="auto" style="margin-top:10px;padding:14px 16px;background:${NUDE};border-right:3px solid ${CHAMPAGNE};border-radius:4px;font:16px/1.6 ${SERIF};color:${ESPRESSO};">${escapeHtml(message).replace(/\n/g, "<br>")}</div>`
    : dash;

  const html = `<!doctype html>
<html lang="ar" dir="rtl">
<body dir="rtl" style="margin:0;padding:0;background:${NUDE};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(subject)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${NUDE};padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">
        <tr>
          <td style="background:${HEADER};border-radius:14px 14px 0 0;padding:30px 28px;text-align:center;border-bottom:3px solid ${CHAMPAGNE};">
            <div style="font:15px ${SERIF};color:${MUTED};">رد جديد على الدعوة</div>
            <div style="margin-top:8px;font:bold 30px ${SERIF};color:${ESPRESSO};">أنس وسمية</div>
          </td>
        </tr>
        <tr>
          <td style="background:${PAPER};border-radius:0 0 14px 14px;padding:28px;">
            <div style="font:24px/1.4 ${SERIF};color:${ESPRESSO};text-align:right;"><span dir="auto">${escapeHtml(name)}</span></div>
            <div style="margin-top:12px;">${badge}</div>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;border-top:1px solid ${LINE};">
              ${yes ? row("عدد الحضور", guests === 1 ? "شخص واحد" : "شخصان") : ""}
              ${yes ? row("مرافق", plusOne ? "نعم" : "لا") : ""}
              ${message ? messageRow(messageBlock) : row("الرسالة", messageBlock)}
              ${row("وقت الوصول", escapeHtml(when))}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 8px;text-align:center;font:12px ${SERIF};color:${MUTED};">
            أُرسلت تلقائيًا من موقع دعوة الزفاف${siteUrl ? ` · <a href="${escapeHtml(siteUrl)}" style="color:${ESPRESSO};">${escapeHtml(siteUrl)}</a>` : ""}
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    "رد جديد على دعوة أنس وسمية",
    "",
    `الاسم: ${name}`,
    `الحضور: ${yes ? "سيحضر" : "يعتذر"}`,
    ...(yes ? [`عدد الحضور: ${guests}`, `مرافق: ${plusOne ? "نعم" : "لا"}`] : []),
    `الرسالة: ${message || "-"}`,
    `وقت الوصول: ${when}`,
    ...(siteUrl ? ["", siteUrl] : []),
  ].join("\n");

  return { subject, html, text };
};
