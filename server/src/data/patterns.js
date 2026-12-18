export const DIGITAL_ARREST_RULES = [
  {
    id: "da-authority-impersonation",
    category: "Digital Arrest Scam",
    label: "Law Enforcement / Cyber Crime Impersonation",
    weight: 28,
    pattern: /\b(cyber\s*crime|police\s*(station|officer|cell)|cbi|nia|enforcement\s*directorate|customs|narcotics|court\s*summon|arrest\s*warrant)\b/i,
    explanation: "Scammers impersonate police, cyber-crime cells, or investigative agencies to manufacture panic.",
    recommendation: "Hang up or disengage immediately. Real law enforcement does not conduct 'digital arrests' over video calls or messaging apps."
  },
  {
    id: "da-fir-parcel-threat",
    category: "Digital Arrest Scam",
    label: "Fake FIR, Parcel, or Illegal Activity Accusation",
    weight: 25,
    pattern: /\b(fir\s*(registered|filed|number)|parcel\s*(seized|held|intercepted)|drugs?\s*(found|seized)|money\s*laundering|aadhaar\s*(misused|linked)|sim\s*card\s*(blocked|illegal))\b/i,
    explanation: "Fabricated accusations involving illegal parcels, money laundering, or registered FIRs are standard intimidation hooks.",
    recommendation: "Verify independently through official government portals or by visiting a local station—never use phone numbers provided in the message."
  },
  {
    id: "da-video-call-isolation",
    category: "Digital Arrest Scam",
    label: "Mandatory Video Call / Secrecy Demand",
    weight: 26,
    pattern: /\b(stay\s*on\s*(video\s*call|skype|whatsapp\s*video)|do\s*not\s*(disconnect|hang\s*up|tell\s*anyone)|confidential\s*investigation|digital\s*arrest)\b/i,
    explanation: "Demanding continuous video presence or secrecy isolates victims from trusted advice while escalating coercion.",
    recommendation: "End the call immediately and talk to a family member or trusted friend."
  }
];

export const PHISHING_RULES = [
  {
    id: "ph-false-urgency",
    category: "Phishing Indicator",
    label: "Artificial Urgency / Deadline Pressure",
    weight: 16,
    pattern: /\b(within\s*\d+\s*(minutes?|hours?)|account\s*(suspended|blocked|deactivated|frozen)|final\s*notice|act\s*now|immediately|urgent\s*action|expires?\s*today)\b/i,
    explanation: "Urgent deadlines push you to act before checking whether a message is legitimate.",
    recommendation: "Pause and navigate to the official website or app directly rather than reacting to countdown pressure."
  },
  {
    id: "ph-credential-otp-request",
    category: "Phishing Indicator",
    label: "Credential, PIN, KYC, or OTP Request",
    weight: 24,
    pattern: /\b(share\s*(your\s*)?(otp|pin|password|cvv)|update\s*kyc|verify\s*(your\s*)?(account|bank|card|identity)|login\s*credentials)\b/i,
    explanation: "Legitimate banks, payment apps, and service providers do not ask you to share OTPs, PINs, or passwords.",
    recommendation: "Never share one-time passwords or login details via links, calls, or chat."
  },
  {
    id: "ph-payment-reward-hook",
    category: "Phishing Indicator",
    label: "Unverified Payment Demand or Too-Good-To-Be-True Offer",
    weight: 18,
    pattern: /\b(pay\s*(fine|penalty|fee|tax|processing)|refund\s*(pending|claim)|lottery|jackpot|cashback\s*winner|free\s*gift|upi\s*request)\b/i,
    explanation: "Requests for 'clearance fees' or unexpected rewards frequently precede financial theft.",
    recommendation: "Treat unsolicited refunds, prizes, or payment demands as high risk until verified through an official channel."
  }
];

export const MALICIOUS_APP_RULES = [
  {
    id: "app-sideload-apk",
    category: "Malicious App Indicator",
    label: "Unofficial Installer / APK Download Prompt",
    weight: 25,
    pattern: /\b(download\s*(this\s*)?(apk|app|file)|install\s*(from\s*)?(link|browser|unknown\s*sources)|enable\s*unknown\s*sources)\b/i,
    explanation: "Installing apps outside official app stores bypasses store security checks and can expose devices to spyware or banking trojans.",
    recommendation: "Only install apps from official app stores and avoid opening APK links sent via SMS, WhatsApp, or email."
  },
  {
    id: "app-excessive-permissions",
    category: "Malicious App Indicator",
    label: "High-Risk Device Permission Requests",
    weight: 20,
    pattern: /\b(accessibility\s*(service|permission)|screen\s*sharing|remote\s*access|anydesk|teamviewer|sms\s*permission|read\s*messages)\b/i,
    explanation: "Accessibility, screen-sharing, and SMS permissions can let malicious or coercive apps read OTPs or control your screen.",
    recommendation: "Do not grant screen-sharing or accessibility permissions to callers or unfamiliar apps."
  }
];

export const SUSPICIOUS_TLDS = new Set([
  "zip", "mov", "top", "xyz", "click", "loan", "work", "gq", "tk", "ml", "ga", "cf", "rest", "icu"
]);

export const BRAND_LOOKALIKES = [
  "google", "microsoft", "apple", "amazon", "paypal", "netflix", "instagram",
  "whatsapp", "hdfc", "icici", "sbi", "axis", "paytm", "irs", "gov"
];

export const HOMOGLYPH_MAP = {
  "\u0430": "a",
  "\u0435": "e",
  "\u043e": "o",
  "\u0440": "p",
  "\u0441": "c",
  "\u0443": "y",
  "\u0445": "x",
  "\u0456": "i",
  "\u03bf": "o",
  "\u03b1": "a",
  "\u03b5": "e"
};
