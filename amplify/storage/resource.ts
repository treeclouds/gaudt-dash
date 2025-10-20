import { defineStorage } from '@aws-amplify/backend';

export const storage = defineStorage({
  name: 'mobadasFiles',
    access: (allow) => ({
    'cogs/*': [
      allow.guest.to(['read']),
      allow.authenticated.to(['read'])
    ],
    'geojsons/*': [
      allow.guest.to(['read']),
      allow.authenticated.to(['read'])
    ],
    'points/*': [
      allow.guest.to(['read']),
      allow.authenticated.to(['read'])
    ],
  })
});
