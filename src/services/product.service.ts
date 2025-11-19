import { prisma } from "../db/connection"
import snakecaseKeys from "snakecase-keys";
import { ICreateProductServiceProps, IDeleteProductServiceProps, IGetProductByIdServiceProps, IUpdateProductServiceProps } from "../types/product";
import { Prisma } from "../generated/prisma/client";

export const getListProductService = async () => {
    const products = await prisma.product.findMany({
        where: {
            deletedAt: null
        }, omit: {
            deletedAt: true
        }
    })

    const responseFormatter = products.map((product) => {
        return snakecaseKeys({
            ...product,
            price: Number(product.price)
        })
    })
    return responseFormatter
}

export const getProductByIDService = async ({id}: IGetProductByIdServiceProps) => {
    const product = await prisma.product.findUnique({
        where: {
            id,
            deletedAt: null
        }, omit: {
            deletedAt: true
        }
    })

    if (!product) {
        throw {message: "Product not found", isExpose: true}
    }

    return snakecaseKeys({
        ...product,
        price: Number(product.price)
    })
}

export const createProductService = async ({
    name, sku, description, price
}: ICreateProductServiceProps) => {
    try {
    const product = await prisma.product.create({
        data: {
            name, sku, description, price
        }, omit: {
            deletedAt: true
        }
    })

    return snakecaseKeys({
        ...product,
        price: Number(product.price)
    })
    } catch (error: unknown) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            const target = (error.meta?.target as string | undefined);

            if (target?.includes("name")) {
                throw { message: "Product name must be unique", isExpose: true }
            }

            if (target?.includes("sku")) {
                throw { message: "Product sku must be unique", isExpose: true }
            }

            throw { message: "Product must be unique", isExpose: true }
        }

        throw error;
    }
}

export const updateProductService = async ({
    id, name, sku, description, price
}: IUpdateProductServiceProps) => {
    try {
        const product = await prisma.product.update({
            where: {
                id,
                deletedAt: null
            },
            data: {
                name, sku, description, price
            },
            omit: {
                deletedAt: true
            }
        })

        if (!product) {
            throw {message: "Product not found", isExpose: true}
        }

        return snakecaseKeys({
            ...product,
            price: Number(product.price)
        })
    } catch (error: unknown) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            const target = (error.meta?.target as string | undefined);

            if (target?.includes("name")) {
                throw { message: "Product name must be unique", isExpose: true }
            }

            if (target?.includes("sku")) {
                throw { message: "Product sku must be unique", isExpose: true }
            }

            throw { message: "Product must be unique", isExpose: true }
        }

        throw error;
    }
}

export const deleteProductService = async ({id}: IDeleteProductServiceProps) => {
    await prisma.product.update({
        where: {
            id,
            deletedAt: null
        },
        data: {
            deletedAt: new Date()
        }
    })
}
