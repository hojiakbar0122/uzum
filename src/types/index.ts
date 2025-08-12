export interface IProduct {
    id: number
    title:string
    price: number
    thumbnail: string
    stock: number
}

export type ICartProduct = IProduct & {
    amount: number
}
