import * as yup from "yup";

export const createProductSchema = yup.object().shape({
  name: yup.string().required("Name is required"),
  sku: yup.string().required("SKU is required"),
  description: yup.string().required("Description is required"),
  price: yup.number().required("Price is required"),
});

export const updateProductSchema = yup.object().shape({
  name: yup.string().optional(),
  sku: yup.string().optional(),
  description: yup.string().optional(),
  price: yup.number().optional(),
});