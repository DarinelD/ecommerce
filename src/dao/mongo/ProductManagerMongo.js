import { ProductModel } from "../../models/product.model.js";

export class ProductManagerMongo {
  async getProducts({ limit = 10, page = 1, query = "", sort = "" }) {
    const filter = {};

    if (query) {
      // Filter by category OR availability
      if (query === "true" || query === "false") {
        filter.status = query === "true";
      } else {
        filter.category = { $regex: query, $options: "i" };
      }
    }

    const options = {
      limit: parseInt(limit),
      page: parseInt(page),
      lean: true,
    };

    if (sort === "asc") options.sort = { price: 1 };
    if (sort === "desc") options.sort = { price: -1 };

    return await ProductModel.paginate(filter, options);
  }

  async getProductById(id) {
    return await ProductModel.findById(id).lean();
  }

  async addProduct(data) {
    const product = new ProductModel(data);
    return await product.save();
  }

  async updateProduct(id, data) {
    const { _id, ...updateData } = data;
    return await ProductModel.findByIdAndUpdate(id, updateData, { new: true });
  }

  async deleteProduct(id) {
    return await ProductModel.findByIdAndDelete(id);
  }
}
