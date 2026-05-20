import { CartModel } from "../../models/cart.model.js";

export class CartManagerMongo {
  async createCart() {
    const cart = new CartModel({ products: [] });
    return await cart.save();
  }

  async getCartById(id) {
    return await CartModel.findById(id).populate("products.product").lean();
  }

  async addProductToCart(cartId, productId) {
    const cart = await CartModel.findById(cartId);
    if (!cart) throw new Error("Carrito no encontrado");

    const index = cart.products.findIndex(
      (p) => p.product.toString() === productId
    );

    if (index >= 0) {
      cart.products[index].quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    return await cart.save();
  }

  async removeProductFromCart(cartId, productId) {
    return await CartModel.findByIdAndUpdate(
      cartId,
      { $pull: { products: { product: productId } } },
      { new: true }
    );
  }

  async updateCart(cartId, products) {
    return await CartModel.findByIdAndUpdate(
      cartId,
      { products },
      { new: true }
    );
  }

  async updateProductQuantity(cartId, productId, quantity) {
    const cart = await CartModel.findById(cartId);
    if (!cart) throw new Error("Carrito no encontrado");

    const index = cart.products.findIndex(
      (p) => p.product.toString() === productId
    );
    if (index < 0) throw new Error("Producto no encontrado en el carrito");

    cart.products[index].quantity = quantity;
    return await cart.save();
  }

  async clearCart(cartId) {
    return await CartModel.findByIdAndUpdate(
      cartId,
      { products: [] },
      { new: true }
    );
  }
}
