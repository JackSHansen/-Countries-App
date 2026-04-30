"use client";

import { useMemo, useState } from 'react';

import type { Country } from '../../countries.types';
import { CountryCard } from '../country-card/CountryCard';
import { CountryModal } from '../country-modal/CountryModal';
import { CountrySearch } from '../country-search/CountrySearch';

type CountryExplorerProps = {
  countries: Country[];
};

export function CountryExplorer({ countries }: CountryExplorerProps) {
  const [search, setSearch] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  const filteredCountries = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return countries;
    }

    return countries.filter((country) => {
      const searchIndex = [country.name, country.native, country.currency, country.emoji]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchIndex.includes(normalizedSearch);
    });
  }, [countries, search]);

  return (
    <section className="countries-panel" aria-label="Lande">
      <div className="countries-toolbar">
        <CountrySearch value={search} onChange={setSearch} />
        <p className="countries-count">{filteredCountries.length} lande vist</p>
      </div>

      <div className="countries-grid">
        {filteredCountries.map((country) => (
          <CountryCard key={country.name} country={country} onSelect={setSelectedCountry} />
        ))}
      </div>

      {selectedCountry ? (
        <CountryModal country={selectedCountry} onClose={() => setSelectedCountry(null)} />
      ) : null}
    </section>
  );
}