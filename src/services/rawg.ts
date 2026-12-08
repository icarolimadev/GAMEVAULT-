import type { Game } from '../types/game';

const RAWG_BASE_URL = 'https://api.rawg.io/api';
const RAWG_API_KEY = process.env.EXPO_PUBLIC_RAWG_API_KEY;

type RawgGame = {
  id: number;
  name: string;
  background_image: string | null;
  rating: number;
  description?: string;
  description_raw?: string;
  genres?: { name: string }[];
  platforms?: { platform: { name: string } }[];
};

type RawgListResponse = {
  results: RawgGame[];
};

function requireApiKey() {
  if (!RAWG_API_KEY) {
    throw new Error('Chave RAWG não encontrada. Confira EXPO_PUBLIC_RAWG_API_KEY em .env.local.');
  }

  return RAWG_API_KEY;
}

async function requestRawg<T>(path: string): Promise<T> {
  const separator = path.includes('?') ? '&' : '?';
  const response = await fetch(`${RAWG_BASE_URL}${path}${separator}key=${requireApiKey()}`);

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('A RAWG recusou a chave. Confira a chave no arquivo .env.local.');
    }
    throw new Error(`A RAWG respondeu com erro (${response.status}). Tente novamente.`);
  }

  return response.json() as Promise<T>;
}

function mapGame(game: RawgGame): Game {
  return {
    id: game.id,
    title: game.name,
    coverUrl: game.background_image ?? '',
    genre: game.genres?.map((genre) => genre.name).join(', ') || 'Gênero não informado',
    rating: game.rating,
    description: game.description_raw ?? '',
    platforms: game.platforms?.map(({ platform }) => platform.name) ?? [],
  };
}

function plainText(description: string) {
  return description
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export async function getTopRatedGames(): Promise<Game[]> {
  const response = await requestRawg<RawgListResponse>('/games?page_size=10&ordering=-rating');
  return response.results.map(mapGame);
}

export async function getGameDetails(gameId: Game['id']): Promise<Pick<Game, 'description' | 'platforms'>> {
  const game = await requestRawg<RawgGame>(`/games/${gameId}`);
  const mappedGame = mapGame(game);

  return {
    description: plainText(game.description_raw || game.description || 'A RAWG não forneceu uma descrição para este jogo.'),
    platforms: mappedGame.platforms,
  };
}
