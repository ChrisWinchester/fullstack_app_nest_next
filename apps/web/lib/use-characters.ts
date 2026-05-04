'use client';

import { useQuery } from '@tanstack/react-query';
import { graphqlClient } from './graphql-client';
import { GetCharactersDocument, type GetCharactersQueryVariables } from '../__generated__/graphql';

export function useCharacters(variables: GetCharactersQueryVariables = {}) {
  return useQuery({
    queryKey: ['characters', variables],
    queryFn: () => graphqlClient.request(GetCharactersDocument, variables),
  });
}
