/** Formato que a interface espera receber para cada jogo. */
export type Game = {
  id: string | number;
  title: string;
  coverUrl: string;
  genre: string;
  rating: string | number;
  description: string;
  platforms: string[];
};
