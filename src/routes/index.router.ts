import { Router } from "express";
import productRouter from "./product.router";

const mainRouter = Router();

//Product
mainRouter.use("/api/products", productRouter);

export default mainRouter;
