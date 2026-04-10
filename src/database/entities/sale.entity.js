import mongoose from "mongoose";

const saleSchema = new mongoose.Schema({
  client_name: {
    type: String,
    required: true,
    trim: true,
  },
  client_email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  products: [
    {
      product_id: {
        type: String,
        required: true,
      },
      price: {
        type: Number,
        required: true,
        min: 0,
      },
      tva: {
        type: Number,
        required: true,
        min: 0,
      },
      category: {
        type: String,
        required: true,
      },
    },
  ],
});

export const saleModel = mongoose.model("Sale", saleSchema);
