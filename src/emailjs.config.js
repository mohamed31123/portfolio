// ─────────────────────────────────────────────
//  CONFIGURATION EMAILJS
//  Étapes pour obtenir ces clés (5 minutes) :
//
//  1. Va sur https://www.emailjs.com et crée un compte GRATUIT
//
//  2. "Email Services" → Add New Service → Gmail (ou autre)
//     → Connecte ton compte m.eddinari5197@uca.ac.ma
//     → Copie le "Service ID" → remplace VOTRE_SERVICE_ID
//
//  3. "Email Templates" → Create New Template
//     Colle ce template dans le corps :
//     ──────────────────────────────
//     De : {{from_name}} ({{from_email}})
//     Sujet : {{subject}}
//
//     {{message}}
//     ──────────────────────────────
//     → Sauvegarde → Copie le "Template ID" → remplace VOTRE_TEMPLATE_ID
//
//  4. "Account" → API Keys
//     → Copie ta "Public Key" → remplace VOTRE_PUBLIC_KEY
// ─────────────────────────────────────────────

export const EMAILJS_CONFIG = {
  SERVICE_ID:  'VOTRE_SERVICE_ID',   // ex: service_abc123
  TEMPLATE_ID: 'VOTRE_TEMPLATE_ID',  // ex: template_xyz456
  PUBLIC_KEY:  'VOTRE_PUBLIC_KEY',   // ex: aBcDeFgHiJkLmNoP
}
