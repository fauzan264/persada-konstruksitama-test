import { Router } from "express";
import { createProductController, deleteProductController, getListProductController, getProductByIDController, updateProductController } from "../controllers/product.controller";
import { validateYup } from "../middlewares/validateYup";
import { createProductSchema, updateProductSchema } from "../validations/product.validation";

const productRouter = Router();

productRouter.get("/", getListProductController);
productRouter.get("/:id", getProductByIDController);
productRouter.post("/", validateYup(createProductSchema), createProductController);
productRouter.put("/:id", validateYup(updateProductSchema), updateProductController);
productRouter.delete("/:id", deleteProductController);

export default productRouter;