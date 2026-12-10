export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Product = {
  id: string;
  name: string;
  priceInCents: number;
  image: ProductImage;
  affiliateUrl: string;
  store: string;
  badge?: string;
};
