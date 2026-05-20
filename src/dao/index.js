import dotenv from "dotenv";
dotenv.config();

let ProductManager, CartManager;

if (process.env.PERSISTENCE === "FS") {
  const { ProductManagerFS } = await import("./fs/ProductManagerFS.js");
  const { CartManagerFS } = await import("./fs/CartManagerFS.js");
  ProductManager = ProductManagerFS;
  CartManager = CartManagerFS;
  console.log("📂 Persistencia: FileSystem");
} else {
  const { ProductManagerMongo } = await import("./mongo/ProductManagerMongo.js");
  const { CartManagerMongo } = await import("./mongo/CartManagerMongo.js");
  ProductManager = ProductManagerMongo;
  CartManager = CartManagerMongo;
  console.log("🍃 Persistencia: MongoDB");
}

export { ProductManager, CartManager };
