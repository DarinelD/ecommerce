import { ProductManager } from "../dao/index.js";

const manager = new ProductManager();

export const getProducts = async (req, res) => {
  try {
    const { limit = 10, page = 1, query = "", sort = "" } = req.query;
    const result = await manager.getProducts({ limit, page, query, sort });

    const buildLink = (p) =>
      p
        ? `/api/products?limit=${limit}&page=${p}&query=${query}&sort=${sort}`
        : null;

    res.json({
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: buildLink(result.prevPage),
      nextLink: buildLink(result.nextPage),
    });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await manager.getProductById(req.params.pid);
    if (!product)
      return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    res.json({ status: "success", payload: product });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { title, description, code, price, status, stock, category, thumbnails } = req.body;
    if (!title || !description || !code || !price || !stock || !category) {
      return res.status(400).json({ status: "error", message: "Faltan campos obligatorios" });
    }
    const product = await manager.addProduct({
      title, description, code,
      price: parseFloat(price),
      status: status !== undefined ? status : true,
      stock: parseInt(stock),
      category,
      thumbnails: thumbnails || [],
    });

    req.io?.emit("productAdded", product);
    res.status(201).json({ status: "success", payload: product });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const updated = await manager.updateProduct(req.params.pid, req.body);
    if (!updated)
      return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    req.io?.emit("productUpdated", updated);
    res.json({ status: "success", payload: updated });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const result = await manager.deleteProduct(req.params.pid);
    if (!result)
      return res.status(404).json({ status: "error", message: "Producto no encontrado" });
    req.io?.emit("productDeleted", req.params.pid);
    res.json({ status: "success", message: "Producto eliminado" });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
};
