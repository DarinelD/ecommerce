import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FILE_PATH = path.join(__dirname, "../../../data/products.json");

export class ProductManagerFS {
  async #readFile() {
    try {
      const data = await fs.readFile(FILE_PATH, "utf-8");
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async #writeFile(data) {
    await fs.mkdir(path.dirname(FILE_PATH), { recursive: true });
    await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2));
  }

  async getProducts({ limit = 10, page = 1, query = "", sort = "" }) {
    let products = await this.#readFile();

    if (query) {
      if (query === "true" || query === "false") {
        products = products.filter((p) => p.status === (query === "true"));
      } else {
        products = products.filter((p) =>
          p.category.toLowerCase().includes(query.toLowerCase())
        );
      }
    }

    if (sort === "asc") products.sort((a, b) => a.price - b.price);
    if (sort === "desc") products.sort((a, b) => b.price - a.price);

    const total = products.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const docs = products.slice(start, start + parseInt(limit));

    return {
      docs,
      totalDocs: total,
      limit: parseInt(limit),
      totalPages,
      page: parseInt(page),
      hasPrevPage: page > 1,
      hasNextPage: page < totalPages,
      prevPage: page > 1 ? page - 1 : null,
      nextPage: page < totalPages ? page + 1 : null,
    };
  }

  async getProductById(id) {
    const products = await this.#readFile();
    return products.find((p) => p._id === id) || null;
  }

  async addProduct(data) {
    const products = await this.#readFile();
    const newProduct = { _id: Date.now().toString(), ...data };
    products.push(newProduct);
    await this.#writeFile(products);
    return newProduct;
  }

  async updateProduct(id, data) {
    const products = await this.#readFile();
    const index = products.findIndex((p) => p._id === id);
    if (index < 0) throw new Error("Producto no encontrado");
    const { _id, ...updateData } = data;
    products[index] = { ...products[index], ...updateData };
    await this.#writeFile(products);
    return products[index];
  }

  async deleteProduct(id) {
    const products = await this.#readFile();
    const filtered = products.filter((p) => p._id !== id);
    if (filtered.length === products.length) throw new Error("Producto no encontrado");
    await this.#writeFile(filtered);
    return true;
  }
}
