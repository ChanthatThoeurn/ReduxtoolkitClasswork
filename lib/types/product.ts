// In your productsApi.ts or types file

export interface ProdectRespone {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: { rate: number; count: number }; // ✅ Add this
}
export type Category = {
    id: number;
    name: string;
    slug: string;
    image: string;
    creationAt: string;
    updateAt: string;
}