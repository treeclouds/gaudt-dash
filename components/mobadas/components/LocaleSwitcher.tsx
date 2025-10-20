import {useLocale, useTranslations} from 'next-intl';
import {routing} from '@/i18n/routing';
import LocaleSwitcherSelect from '@/components/LocaleSwitcherSelect';
import { MenuItem, ListItemIcon, ListItemText,  } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';

export default function LocaleSwitcher() {
  const t = useTranslations('LocaleSwitcher');
  const locale = useLocale();

  return (
    <LocaleSwitcherSelect defaultValue={locale} label={t('label')}>
      {routing.locales.map((cur) => (
        <MenuItem key={cur} value={cur}>
          <ListItemIcon>
            {cur === locale && <CheckIcon fontSize="small" />}
          </ListItemIcon>
          <ListItemText primary={t('locale', {locale: cur})} />
        </MenuItem>
      ))}
    </LocaleSwitcherSelect>
  );
}