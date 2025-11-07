export const AccountType = {
  FREE: 'FREE',
  TRIAL: 'TRIAL',
  STARTER: 'STARTER',
  PREMIUM: 'PREMIUM',
  PRO: 'PRO',
  BUSINESS_SUBSCRIBER: 'BUSINESS_SUBSCRIBER',
};

export const AccountOptions = {
  [AccountType.FREE]: {
    label: 'Free',
    companyExportEnabled: false,
    peopleExportEnabled: false,
  },
  [AccountType.TRIAL]: {
    label: 'Trial',
    companyExportEnabled: false,
    peopleExportEnabled: false,
  },
  [AccountType.STARTER]: {
    label: 'Starter',
    companyExportEnabled: false,
    peopleExportEnabled: false,
  },
  [AccountType.PREMIUM]: {
    label: 'Premium',
    companyExportEnabled: true,
    peopleExportEnabled: true,
  },
  [AccountType.PRO]: {
    label: 'Pro',
    companyExportEnabled: true,
    peopleExportEnabled: true,
  },
  [AccountType.BUSINESS_SUBSCRIBER]: {
    label: 'Corporate',
    companyExportEnabled: true,
    peopleExportEnabled: true,
  },
};
