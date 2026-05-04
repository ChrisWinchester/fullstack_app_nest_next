import { Resolver, Query, Args } from '@nestjs/graphql';
import { Character } from './character.entity';
import { CharactersService } from './characters.service';
import { CharacterFilterInput } from './character-filter.input';

@Resolver(() => Character)
export class CharactersResolver {
  constructor(private readonly charactersService: CharactersService) {}

  @Query(() => [Character], { name: 'characters' })
  findAll(@Args('filter', { type: () => CharacterFilterInput, nullable: true }) filter?: CharacterFilterInput) {
    return this.charactersService.findAll(filter);
  }
}
