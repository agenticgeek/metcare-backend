/**
 * Auth API copy — EN/FR/ES (Accept-Language: fr, en or es).
 * Non-auth routes keep using constants/messages.js (English).
 */

const STRINGS = {
  en: {
    LOGIN_GENERIC: 'Incorrect email or password.',
    ACCOUNT_PENDING: 'Your account is not yet activated. Check your emails.',
    ACCOUNT_DISABLED:
      'Your account has been disabled. Contact your administrator.',
    FORGOT_PASSWORD_SUCCESS:
      'If an account exists with this email, you will receive a reset link shortly.',
    TOKEN_INVALID: 'This link is invalid.',
    TOKEN_ALREADY_USED:
      'This link has already been used. Sign in directly.',
    TOKEN_EXPIRED: 'This link has expired — contact your administrator.',
    RESET_TOKEN_INVALID: 'This link is invalid.',
    PASSWORDS_MUST_MATCH: 'Passwords must match.',
    REGISTER_SUCCESS:
      'Check your email to activate your account before signing in.',
    REGISTER_EMAIL_EXISTS: 'An account with this email already exists.',
    ACTIVATION_EMAIL_FAILED:
      'Could not send activation email. Check Resend configuration.',
  },
  es: {
    LOGIN_GENERIC: 'Correo electrónico o contraseña incorrectos.',
    ACCOUNT_PENDING: 'Tu cuenta todavía no está activada. Revisa tu correo electrónico.',
    ACCOUNT_DISABLED: 'Tu cuenta ha sido desactivada. Ponte en contacto con tu administrador.',
    FORGOT_PASSWORD_SUCCESS:
      'Si existe una cuenta con este correo, recibirás en breve un enlace para restablecer tu contraseña.',
    TOKEN_INVALID: 'Este enlace no es válido.',
    TOKEN_ALREADY_USED: 'Este enlace ya se ha utilizado. Inicia sesión directamente.',
    TOKEN_EXPIRED: 'Este enlace ha caducado: ponte en contacto con tu administrador.',
    RESET_TOKEN_INVALID: 'Este enlace no es válido.',
    PASSWORDS_MUST_MATCH: 'Las contraseñas deben coincidir.',
    REGISTER_SUCCESS: 'Revisa tu correo electrónico para activar tu cuenta antes de iniciar sesión.',
    REGISTER_EMAIL_EXISTS: 'Ya existe una cuenta con este correo electrónico.',
    ACTIVATION_EMAIL_FAILED:
      'No se ha podido enviar el correo de activación. Revisa la configuración de Resend.',
  },
  fr: {
    LOGIN_GENERIC: 'Email ou mot de passe incorrect.',
    ACCOUNT_PENDING:
      "Votre compte n'est pas encore activé. Vérifiez vos emails.",
    ACCOUNT_DISABLED:
      'Votre compte a été désactivé. Contactez votre administrateur.',
    FORGOT_PASSWORD_SUCCESS:
      'Si un compte existe avec cet email, vous recevrez un lien de réinitialisation dans quelques minutes.',
    TOKEN_INVALID: 'Ce lien est invalide.',
    TOKEN_ALREADY_USED:
      'Ce lien a déjà été utilisé. Connectez-vous directement.',
    TOKEN_EXPIRED: 'Ce lien a expiré — contactez votre administrateur.',
    RESET_TOKEN_INVALID: 'Ce lien est invalide.',
    PASSWORDS_MUST_MATCH: 'Les mots de passe ne correspondent pas.',
    REGISTER_SUCCESS:
      'Vérifiez vos emails pour activer votre compte avant de vous connecter.',
    REGISTER_EMAIL_EXISTS: 'Un compte existe déjà avec cet email.',
    ACTIVATION_EMAIL_FAILED:
      "Impossible d'envoyer l'email d'activation. Vérifiez la configuration Resend.",
  },
};

function pickLocale(req) {
  if (!req?.headers?.['accept-language']) return 'en';
  const first = String(req.headers['accept-language']).split(',')[0].trim().toLowerCase();
  if (first.startsWith('fr')) return 'fr';
  if (first.startsWith('es')) return 'es';
  return 'en';
}

function t(req, key) {
  const locale = pickLocale(req);
  const pack = STRINGS[locale] || STRINGS.en;
  return pack[key] ?? STRINGS.en[key] ?? key;
}

module.exports = { t, pickLocale, STRINGS };
