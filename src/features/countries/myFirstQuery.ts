import { gql } from 'graphql-request';

export const myFirstQuery = gql`
  query Query {
    countries {
      currency
      emoji
      name
      native
      languages {
        native
        name
      }
    }
  }
`;
