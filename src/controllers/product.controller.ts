import { Request, Response } from "express"
import { createProductService, deleteProductService, getListProductService, getProductByIDService, updateProductService } from "../services/product.service";

export const getListProductController = async (req: Request, res: Response) => {
  const products = await getListProductService();

  res.status(200).json({
    success: true,
    message: "Successfully fetched list of product",
    data: products,
  });
}

export const getProductByIDController = async (req: Request, res: Response) => {
  const { id } = req.params;

  const product = await getProductByIDService({ id });

  res.status(200).json({
    success: true,
    message: "Product details fetched successfully.",
    data: product,
  });
}

export const createProductController = async (req: Request, res: Response) => {
    const {
        name,
        sku,
        description,
        price,
    } = req.body;

    const product = await createProductService({
        name, sku, description, price
    });

    res.status(201).json({
        success: true,
        message: "Product created successfully.",
        data: product,
    })
}

export const updateProductController = async (req: Request, res: Response) => {
    const { id } = req.params;
    const {
        name,
        sku,
        description,
        price,
    } = req.body;

    const product = await updateProductService({
        id, name, sku, description, price
    });

    res.status(200).json({
        success: true,
        message: "Product updated successfully.",
        data: product,
    })
}

export const deleteProductController = async (req: Request, res: Response) => {
    const { id } = req.params;

    await deleteProductService({ id });

    res.status(200).json({
        success: true,
        message: "Product deleted successfully.",
    })
}
