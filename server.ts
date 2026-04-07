import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Data
  const menu = [
    {
      id: "1",
      name: "Truffle Risotto",
      description: "Creamy Arborio rice with black truffle and parmesan.",
      price: 28,
      category: "Main Course",
      image: "https://picsum.photos/seed/risotto/400/300"
    },
    {
      id: "2",
      name: "Pan-Seared Scallops",
      description: "Fresh scallops with pea purée and crispy pancetta.",
      price: 24,
      category: "Appetizers",
      image: "https://picsum.photos/seed/scallops/400/300"
    },
    {
      id: "3",
      name: "Chocolate Fondant",
      description: "Warm chocolate cake with a molten center and vanilla bean ice cream.",
      price: 14,
      category: "Desserts",
      image: "https://picsum.photos/seed/chocolate/400/300"
    },
    {
      id: "4",
      name: "Wagyu Beef Burger",
      description: "Premium Wagyu beef, caramelized onions, and truffle aioli.",
      price: 32,
      category: "Main Course",
      image: "https://picsum.photos/seed/burger/400/300"
    },
    {
      id: "5",
      name: "Burrata Salad",
      description: "Heirloom tomatoes, fresh burrata, and basil pesto.",
      price: 18,
      category: "Appetizers",
      image: "https://picsum.photos/seed/burrata/400/300"
    }
  ];

  const reservations: any[] = [];

  // API Routes
  app.get("/api/menu", (req, res) => {
    res.json(menu);
  });

  app.post("/api/reservations", (req, res) => {
    const reservation = {
      id: Math.random().toString(36).substr(2, 9),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    reservations.push(reservation);
    console.log("New reservation:", reservation);
    res.status(201).json({ message: "Reservation successful", reservation });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
