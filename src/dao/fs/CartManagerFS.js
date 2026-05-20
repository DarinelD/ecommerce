import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FILE_PATH = path.join(__dirname, "../../../data/carts.json");

export class CartManagerFS {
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

  async createCart() {
    const carts = await this.#readFile();
    const newCart = { _id: Date.now().toString(), products: [] };
    carts.push(newCart);
    await this.#writeFile(carts);
    return newCart;
  }

  async getCartById(id) {
    const carts = await this.#readFile();
    return carts.find((c) => c._id === id) || null;
  }

  async addProductToCart(cartId, productId) {
    const carts = await this.#readFile();
    const cart = carts.find((c) => c._id === cartId);
    if (!cart) throw new Error("Carrito no encontrado");

    const index = cart.products.findIndex((p) => p.product === productId);
    if (index >= 0) {
      cart.products[index].quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    await this.#writeFile(carts);
    return cart;
  }

  async removeProductFromCart(cartId, productId) {
    const carts = await this.#readFile();
    const cart = carts.find((c) => c._id === cartId);
    if (!cart) throw new Error("Carrito no encontrado");
    cart.products = cart.products.filter((p) => p.product !== productId);
    await this.#writeFile(carts);
    return cart;
  }

  async updateCart(cartId, products) {
    const carts = await this.#readFile();
    const cart = carts.find((c) => c._id === cartId);
    if (!cart) throw new Error("Carrito no encontrado");
    cart.products = products;
    await this.#writeFile(carts);
    return cart;
  }

  async updateProductQuantity(cartId, productId, quantity) {
    const carts = await this.#readFile();
    const cart = carts.find((c) => c._id === cartId);
    if (!cart) throw new Error("Carrito no encontrado");
    const item = cart.products.find((p) => p.product === productId);
    if (!item) throw new Error("Producto no encontrado en el carrito");
    item.quantity = quantity;
    await this.#writeFile(carts);
    return cart;
  }

  async clearCart(cartId) {
    const carts = await this.#readFile();
    const cart = carts.find((c) => c._id === cartId);
    if (!cart) throw new Error("Carrito no encontrado");
    cart.products = [];
    await this.#writeFile(carts);
    return cart;
  }
}
