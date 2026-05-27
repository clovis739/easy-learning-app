import { createContext, type ReactNode, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

export type AppLanguage = 'en' | 'fr';
export type AppThemeMode = 'system' | 'light' | 'dark';

type AppPreferencesContextValue = {
  language: AppLanguage;
  languageLabel: string;
  setLanguage: (language: AppLanguage) => void;
  setThemeMode: (mode: AppThemeMode) => void;
  t: (text: string) => string;
  themeLabel: string;
  themeMode: AppThemeMode;
};

const languageLabels: Record<AppLanguage, string> = {
  en: 'English',
  fr: 'Francais',
};

const themeLabels: Record<AppThemeMode, string> = {
  system: 'Default',
  light: 'Light mode',
  dark: 'Dark mode',
};

const translations: Record<AppLanguage, Record<string, string>> = {
  en: {},
  fr: {
    'About Us': 'A propos',
    'About Us!': 'A propos !',
    'Account & Security': 'Compte et securite',
    'Account Security': 'Securite du compte',
    'Add new credit or debit card': 'Ajouter une nouvelle carte de credit ou debit',
    'All 18 Lesson': 'Les 18 lecons',
    'App Appearance': "Apparence de l'application",
    'App Language': "Langue de l'application",
    'App updates': "Mises a jour de l'application",
    'Bill Reminder': 'Rappel de facture',
    Cancel: 'Annuler',
    'Choose Plan': 'Choisir le plan',
    'Choose Theme': 'Choisir le theme',
    'Commercial License': 'Licence commerciale',
    'Confirm Payment of': 'Confirmer le paiement de',
    'Contact Us': 'Contactez-nous',
    Corrections: 'Corrections',
    Courses: 'Cours',
    'Customer Services': 'Service client',
    'Dark mode': 'Mode sombre',
    Default: 'Par defaut',
    'Delete Account': 'Supprimer le compte',
    Delete: 'Supprimer',
    Downloads: 'Telechargements',
    'EasyLeaning AI': 'EasyLearning IA',
    'Edit Profile': 'Modifier le profil',
    English: 'Anglais',
    'Enter a Cameroon mobile money number.': 'Entrez un numero Mobile Money camerounais.',
    'Enter a valid MTN Cameroon number.': 'Entrez un numero MTN Cameroun valide.',
    'Enter a valid Orange Cameroon number.': 'Entrez un numero Orange Cameroun valide.',
    FAQ: 'FAQ',
    'Disable filter': 'Desactiver le filtre',
    'Enable filter': 'Activer le filtre',
    'Focus search': 'Activer la recherche',
    'First Name': 'Prenom',
    'Frequently Asked Questions': 'Questions frequemment posees',
    Francais: 'Francais',
    'Free trial -Valid for 7 days': 'Essai gratuit - Valable 7 jours',
    'General Notification': 'Notification generale',
    Help: 'Aide',
    'Help & Support': 'Aide et support',
    Home: 'Accueil',
    'Invite Friends': 'Inviter des amis',
    'Invite Your friends': 'Invitez vos amis',
    Languages: 'Langues',
    'Lifetime Access': 'Acces a vie',
    'Light mode': 'Mode clair',
    Logout: 'Deconnexion',
    'Log Out': 'Deconnexion',
    Message: 'Message',
    Monthly: 'Mensuel',
    More: 'Plus',
    Name: 'Nom',
    'NAME ON CARD': 'NOM SUR LA CARTE',
    Notifications: 'Notifications',
    Ok: 'Ok',
    Papers: 'Epreuves',
    'Past Questions': 'Anciennes epreuves',
    'Past questions': 'Anciennes epreuves',
    'Payment Request': 'Demande de paiement',
    Popular: 'Populaire',
    'Popular courses': 'Cours populaires',
    'Powered by GPT-4': 'Propulse par GPT-4',
    'Premium Plan': 'Plan Premium',
    Privacy: 'Confidentialite',
    'Privacy Policies': 'Politiques de confidentialite',
    'Privacy policies': 'Politiques de confidentialite',
    Profile: 'Profil',
    'Rate Us': 'Notez-nous',
    Resources: 'Ressources',
    'Save my details for future purchase': 'Enregistrer mes details pour les prochains achats',
    'Save $30': 'Economisez $30',
    'Save $120': 'Economisez $120',
    Search: 'Rechercher',
    'Search a past questions...': 'Rechercher une ancienne epreuve...',
    'Search a topic, course, tutorial...': 'Rechercher un sujet, cours, tutoriel...',
    'Send message': 'Envoyer le message',
    Settings: 'Parametres',
    Share: 'Partager',
    'Mark all as Read': 'Tout marquer comme lu',
    'Source Files': 'Fichiers sources',
    Sound: 'Son',
    'Split Payment': 'Paiement fractionne',
    'Subscription Plan': "Plan d'abonnement",
    'System & services update': 'Mise a jour systeme et services',
    Tel: 'Tel',
    Terms: 'Conditions',
    'Terms & Conditions': 'Conditions generales',
    Theme: 'Theme',
    'This Week': 'Cette semaine',
    'Transaction approved.': 'Transaction approuvee.',
    'Transaction failed, Please try again': 'Transaction echouee. Veuillez reessayer',
    'Transaction pending': 'Transaction en attente',
    'Use a valid Cameroon number like +237 6XX XXX XXX.': 'Utilisez un numero camerounais valide comme +237 6XX XXX XXX.',
    'Validation date': 'Date de validation',
    Vibrate: 'Vibration',
    'View All': 'Voir tout',
    'Yearly': 'Annuel',
    'Demandez quelque chose à\nEasyLearning AI': 'Demandez quelque chose a\nEasyLearning IA',
    Common: 'Commun',
    Others: 'Autres',
    'New Service Available': 'Nouveau service disponible',
    'New Tips Available': 'Nouvelles astuces disponibles',
    'Hi, welcome back': 'Bonjour, bon retour',
    'Hi, welcome nice to have you among us': 'Bonjour, ravi de vous compter parmi nous',
    Website: 'Site web',
    Whatsapp: 'Whatsapp',
    Facebook: 'Facebook',
    Instagram: 'Instagram',
    Linkedin: 'LinkedIn',
    'Our History': 'Notre histoire',
    'Our Mission and values': 'Notre mission et nos valeurs',
    'Our Facilities': 'Nos installations',
    'Computer Engineering': 'Genie informatique',
    'Can I change my email address?': 'Puis-je changer mon adresse e-mail ?',
    'How often are the past questions updated?': 'A quelle frequence les anciennes epreuves sont-elles mises a jour ?',
    'Are the answers provided guaranteed to be correct?': 'Les reponses fournies sont-elles garanties correctes ?',
    'How are the courses structured?': 'Comment les cours sont-ils structures ?',
    'Can I access the courses offline?': 'Puis-je acceder aux cours hors ligne ?',
  },
};

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(null);

type AppPreferencesProviderProps = {
  children: ReactNode;
};

export function AppPreferencesProvider({ children }: AppPreferencesProviderProps) {
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [themeMode, setThemeMode] = useState<AppThemeMode>('system');

  const value = useMemo(
    () => ({
      language,
      languageLabel: languageLabels[language],
      setLanguage,
      setThemeMode,
      t: (text: string) => translations[language][text] ?? text,
      themeLabel: themeLabels[themeMode],
      themeMode,
    }),
    [language, themeMode],
  );

  return <AppPreferencesContext.Provider value={value}>{children}</AppPreferencesContext.Provider>;
}

export function useAppPreferences() {
  const context = useContext(AppPreferencesContext);

  if (!context) {
    throw new Error('useAppPreferences must be used inside AppPreferencesProvider');
  }

  return context;
}

export function useResolvedAppTheme() {
  const systemScheme = useColorScheme();
  const { themeMode } = useAppPreferences();

  return themeMode === 'system' ? (systemScheme ?? 'light') : themeMode;
}

export function useAppThemeColors() {
  const resolvedTheme = useResolvedAppTheme();
  const isDark = resolvedTheme === 'dark';

  return {
    background: isDark ? '#111827' : '#FFFFFF',
    border: isDark ? '#263244' : '#EAF1F8',
    card: isDark ? '#1F2937' : '#FFFFFF',
    iconSurface: isDark ? '#243247' : '#EEF6FF',
    isDark,
    mutedText: isDark ? '#CBD5E1' : '#979796',
    pageBackground: isDark ? '#0B1220' : '#F4F7FB',
    subtleSurface: isDark ? '#172033' : '#F7F8FA',
    text: isDark ? '#FFFFFF' : '#000000',
  };
}
