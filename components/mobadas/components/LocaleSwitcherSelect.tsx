'use client';

import {useParams} from 'next/navigation';
import {Locale} from 'next-intl';
import {ReactNode, useTransition} from 'react';
import {usePathname, useRouter} from '@/i18n/navigation';
import { useTheme} from '@mui/material/styles';

import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import LanguageIcon from '@mui/icons-material/Language';

type Props = {
  children: ReactNode;
  defaultValue: string;
  label: string;
};

export default function LocaleSwitcherSelect({
  children,
  defaultValue,
  label
}: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname();
  const params = useParams();

  const onSelectChange = (event: SelectChangeEvent<string>) => {
    const nextLocale = event.target.value as Locale;
    startTransition(() => {
      router.replace(
        // @ts-expect-error -- TypeScript will validate that only known `params`
        // are used in combination with a given `pathname`. Since the two will
        // always match for the current route, we can skip runtime checks.
        {pathname, params},
        {locale: nextLocale}
      );
    });
  }

  const theme = useTheme();

  return (
    <FormControl sx={{ m: 1, minWidth: 120 }}>
      <Select
        value={defaultValue}
        onChange={onSelectChange}
        displayEmpty
        inputProps={{ 'aria-label': 'Without label' }}
        renderValue={() => (
          <span style={{ display: 'flex', alignItems: 'center' }}>
        <LanguageIcon sx={{ mr: 1 }} />
        language
          </span>
        )}
        sx={{
          height: 40,
        }}
      >
        {children}
      </Select>
    </FormControl>
  );
}