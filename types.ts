export enum Category {
  POLITICS = "Política",
  ECONOMY = "Economía",
  SPORTS = "Deportes",
  TECHNOLOGY = "Tecnología",
  CULTURE = "Cultura",
  WORLD = "Internacional"
}

export interface Author {
  id: number;
  name: string;
  avatarUrl: string;
  role: string;
}

export interface Article {
  id: number;
  title: string;
  subtitle: string; // La "bajada"
  content: string;
  imageUrl: string;
  category: Category;
  author: Author;
  publishedAt: string;
  isHero?: boolean;
}