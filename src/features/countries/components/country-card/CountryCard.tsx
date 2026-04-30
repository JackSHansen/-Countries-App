import type { Country } from '../../countries.types';

type CountryCardProps = {
  country: Country;
  onSelect: (country: Country) => void;
};

export function CountryCard({ country, onSelect }: CountryCardProps) {
  const languages = country.languages
    .map((language) => language.name ?? language.native)
    .filter(Boolean)
    .join(', ');

  return (
    <button className="country-card" type="button" onClick={() => onSelect(country)}>
      <div className="country-flag" aria-hidden="true">
        {country.emoji ?? '🏳️'}
      </div>
      <h2 className="country-name">{country.name}</h2>
      <div className="country-meta">
        <p>{country.native || 'Ingen native navn tilgængelig'}</p>
        <p>{languages || 'Ingen sprog tilgængelige'}</p>
      </div>
    </button>
  );
}