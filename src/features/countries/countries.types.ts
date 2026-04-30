export type CountryLanguage = {
  native?: string | null;
  name?: string | null;
};

export type Country = {
  currency?: string | null;
  emoji?: string | null;
  name: string;
  native?: string | null;
  languages: CountryLanguage[];
};