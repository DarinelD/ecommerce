import { Router } from "express";
import { ProductManager } from "../dao/index.js";
import { CartManager } from "../dao/index.js";

const router = Router();
const productManager = new ProductManager();
const cartManager = new CartManager();

// Home redirects to products
router.get("/", (req, res) => res.redirect("/products"));

// Product list with pagination
router.get("/products", async (req, res) => {
  try {
    const { limit = 10, page = 1, query = "", sort = "" } = req.query;
    const result = await productManager.getProducts({ limit, page, query, sort });

    const buildLink = (p) =>
      p ? `/products?limit=${limit}&page=${p}&query=${query}&sort=${sort}` : null;

    res.render("products", {
      products: result.docs,
      totalPages: result.totalPages,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: buildLink(result.prevPage),
      nextLink: buildLink(result.nextPage),
      query,
      sort,
    });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
});

// Product detail
router.get("/products/:pid", async (req, res) => {
  try {
    const product = await productManager.getProductById(req.params.pid);
    if (!product) return res.status(404).render("error", { message: "Producto no encontrado" });
    res.render("productDetail", { product });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
});

// Cart view
router.get("/carts/:cid", async (req, res) => {
  try {
    const cart = await cartManager.getCartById(req.params.cid);
    if (!cart) return res.status(404).render("error", { message: "Carrito no encontrado" });

    const products = cart.products.map((item) => ({
      product: item.product,
      quantity: item.quantity,
      subtotal: item.product?.price ? item.product.price * item.quantity : 0,
    }));

    const total = products.reduce((sum, item) => sum + item.subtotal, 0);
    res.render("cart", { cart, products, total, cartId: req.params.cid });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
});

// Real-time products admin
router.get("/realtimeproducts", (req, res) => {
  res.render("realTimeProducts");
});

export default router;
