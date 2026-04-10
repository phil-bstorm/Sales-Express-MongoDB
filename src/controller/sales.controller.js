import { saleModel } from "../database/entities/sale.entity.js";

export const salesController = {
  create: async (req, res) => {
    await saleModel.insertOne(req.body);
    res.status(204).send();
  },
  getAll: async (req, res) => {
    const sales = await saleModel.find();
    res.status(200).json(sales);
  },
};
