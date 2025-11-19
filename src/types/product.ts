export interface IGetProductByIdServiceProps {
    id: string;
}

export interface ICreateProductServiceProps {
    name: string;
    sku: string;
    description: string;
    price: number;
}

export interface IUpdateProductServiceProps {
    id: string;
    name: string;
    sku: string;
    description: string;
    price: number;
}

export interface IDeleteProductServiceProps {
    id: string;
}