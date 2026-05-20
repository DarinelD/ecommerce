import { ProductManagerMongo } from "../dao/mongo/ProductManagerMongo.js";

const productManager = new ProductManagerMongo();

export const setupSocket = (io) => {
  io.on("connection", async (socket) => {
    console.log("🔌 Cliente conectado:", socket.id);

    // Mandar productos apenas conecta
    try {
      const result = await productManager.getProducts({ limit: 100, page: 1 });
      socket.emit("updateProducts", result.docs);
    } catch (error) {
      console.error("Error al obtener productos:", error.message);
    }

    socket.on("addProduct", async (productData) => {
      try {
        await productManager.addProduct(productData);
        const result = await productManager.getProducts({ limit: 100, page: 1 });
        io.emit("updateProducts", result.docs);
      } catch (error) {
        socket.emit("error", { message: error.message });
      }
    });

    socket.on("deleteProduct", async (pid) => {
      try {
        await productManager.deleteProduct(pid);
        const result = await productManager.getProducts({ limit: 100, page: 1 });
        io.emit("updateProducts", result.docs);
      } catch (error) {
        socket.emit("error", { message: error.message });
      }
    });

    socket.on("disconnect", () => {
      console.log("🔌 Cliente desconectado:", socket.id);
    });
  });
};