export type TProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  img: string;
};


export type TProductCart = TProduct & {cant:number}