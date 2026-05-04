import { PrismaClient } from '../generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import path from 'path';

const dbPath = path.resolve(__dirname, '../dev.db');
const adapter = new PrismaBetterSqlite3({ url: dbPath });
const prisma = new PrismaClient({ adapter });

const characters = [
  {
    name: 'Rick Sanchez',
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    status: 'ALIVE' as const,
    gender: 'MALE' as const,
    description: 'A genius scientist and alcoholic who drags his grandson on dangerous adventures across the universe.',
  },
  {
    name: 'Morty Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
    status: 'ALIVE' as const,
    gender: 'MALE' as const,
    description: "Rick's good-hearted but easily influenced grandson who accompanies him on interdimensional adventures.",
  },
  {
    name: 'Summer Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
    status: 'ALIVE' as const,
    gender: 'FEMALE' as const,
    description: "Morty's older sister who is a typical teenager concerned with social status and popularity.",
  },
  {
    name: 'Beth Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
    status: 'ALIVE' as const,
    gender: 'FEMALE' as const,
    description: "A horse surgeon and Rick's daughter who struggles with her identity and family responsibilities.",
  },
  {
    name: 'Jerry Smith',
    image: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
    status: 'ALIVE' as const,
    gender: 'MALE' as const,
    description: "Beth's insecure husband and Morty's father who often clashes with Rick due to his mediocrity.",
  },
  {
    name: 'Abadango Cluster Princess',
    image: 'https://rickandmortyapi.com/api/character/avatar/6.jpeg',
    status: 'ALIVE' as const,
    gender: 'FEMALE' as const,
    description: 'A royal alien who resides in the Abadango cluster, known for her regal demeanor.',
  },
  {
    name: 'Abradolf Lincler',
    image: 'https://rickandmortyapi.com/api/character/avatar/7.jpeg',
    status: 'UNKNOWN' as const,
    gender: 'MALE' as const,
    description: 'A failed experiment combining DNA of Abraham Lincoln and Adolf Hitler to create a morally neutral leader.',
  },
  {
    name: 'Adjudicator Rick',
    image: 'https://rickandmortyapi.com/api/character/avatar/8.jpeg',
    status: 'DEAD' as const,
    gender: 'MALE' as const,
    description: 'One of the many Rick variants killed by Evil Morty during his takeover of the Citadel of Ricks.',
  },
  {
    name: 'Agency Director',
    image: 'https://rickandmortyapi.com/api/character/avatar/9.jpeg',
    status: 'DEAD' as const,
    gender: 'MALE' as const,
    description: 'The director of a galactic agency who was killed during a mission gone catastrophically wrong.',
  },
  {
    name: 'Alan Rails',
    image: 'https://rickandmortyapi.com/api/character/avatar/10.jpeg',
    status: 'DEAD' as const,
    gender: 'MALE' as const,
    description: 'A superhero who can summon ghost trains. His parents were killed in a train accident, motivating his unique powers.',
  },
  {
    name: 'Albert Einstein',
    image: 'https://rickandmortyapi.com/api/character/avatar/11.jpeg',
    status: 'DEAD' as const,
    gender: 'MALE' as const,
    description: 'The famous physicist who appeared in a dimension where he is worshipped as a deity.',
  },
  {
    name: 'Amish Cyborg',
    image: 'https://rickandmortyapi.com/api/character/avatar/16.jpeg',
    status: 'DEAD' as const,
    gender: 'MALE' as const,
    description: 'A cyborg raised in an Amish community who rejected technology yet was himself part machine.',
  },
  {
    name: 'Annie',
    image: 'https://rickandmortyapi.com/api/character/avatar/17.jpeg',
    status: 'ALIVE' as const,
    gender: 'FEMALE' as const,
    description: 'A young woman who befriended the Smith family during one of their interdimensional journeys.',
  },
  {
    name: 'Alien Googah',
    image: 'https://rickandmortyapi.com/api/character/avatar/13.jpeg',
    status: 'UNKNOWN' as const,
    gender: 'UNKNOWN' as const,
    description: 'A mysterious alien creature whose origins and fate remain unknown to interdimensional travelers.',
  },
  {
    name: 'Alien Morty',
    image: 'https://rickandmortyapi.com/api/character/avatar/14.jpeg',
    status: 'UNKNOWN' as const,
    gender: 'MALE' as const,
    description: 'An alien who disguised himself as a Morty to infiltrate the Citadel of Ricks.',
  },
  {
    name: 'Antenna Morty',
    image: 'https://rickandmortyapi.com/api/character/avatar/18.jpeg',
    status: 'ALIVE' as const,
    gender: 'MALE' as const,
    description: 'A variant of Morty who grew up in a world where antennas are a common biological feature.',
  },
  {
    name: 'Antenna Rick',
    image: 'https://rickandmortyapi.com/api/character/avatar/19.jpeg',
    status: 'ALIVE' as const,
    gender: 'MALE' as const,
    description: 'A variant of Rick with biological antennas who resides at the Citadel of Ricks.',
  },
  {
    name: 'Ants in my Eyes Johnson',
    image: 'https://rickandmortyapi.com/api/character/avatar/20.jpeg',
    status: 'UNKNOWN' as const,
    gender: 'MALE' as const,
    description: 'A TV salesman who cannot feel or see anything except for the ants crawling in his eyes.',
  },
  {
    name: 'Aqua Morty',
    image: 'https://rickandmortyapi.com/api/character/avatar/21.jpeg',
    status: 'UNKNOWN' as const,
    gender: 'MALE' as const,
    description: 'An aquatic variant of Morty who lives underwater in a dimension covered entirely by ocean.',
  },
  {
    name: 'Aqua Rick',
    image: 'https://rickandmortyapi.com/api/character/avatar/22.jpeg',
    status: 'UNKNOWN' as const,
    gender: 'MALE' as const,
    description: 'An aquatic variant of Rick who breathes underwater and conducts experiments in the deep ocean.',
  },
];

async function main() {
  console.log('Seeding database...');

  await prisma.character.deleteMany();

  for (const character of characters) {
    await prisma.character.create({ data: character });
  }

  console.log(`Seeded ${characters.length} characters.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
