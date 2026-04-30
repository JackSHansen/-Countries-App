import { GraphQLClient } from 'graphql-request';

const endpoint = process.env.NEXT_PUBLIC_GRAPH_ENDPOINT;

if (!endpoint) {
	throw new Error('Missing NEXT_PUBLIC_GRAPH_ENDPOINT in .env.local');
}

export const graphClient = new GraphQLClient(endpoint);