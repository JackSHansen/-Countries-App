import { graphClient } from '@/utils/graphClient';

import { myFirstQuery } from './myFirstQuery';
import type { Country } from './countries.types';

type CountriesQueryResult = {
  countries: Country[];
};

export async function fetchCountries(): Promise<Country[]> {
  try {
    const data = await graphClient.request<CountriesQueryResult>(myFirstQuery);
    return data.countries;
  } catch {
    return [];
  }
}
