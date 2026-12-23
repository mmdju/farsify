import { StaticImageData } from "next/image";

export type Product = {
  title: string;
  description: string;
  fa: {
    title: string;
    description: string;
    content: React.ReactNode;
  };
  thumbnail: StaticImageData | string;
  images: StaticImageData[] | string[];
  slug: string;
  stack?: string[];
  content: React.ReactNode;
};
