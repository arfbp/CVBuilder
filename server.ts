import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Server is running smoothly" });
  });

  // Example API route for sensitive keys (e.g., Gemini)
  // This keeps the GEMINI_API_KEY on the server
  app.post("/api/ai/generate", async (req, res) => {
     try {
       const { prompt } = req.body;
       const apiKey = process.env.GEMINI_API_KEY;
       
       if (!apiKey) {
         return res.status(500).json({ error: "AI service is not configured on the server." });
       }
       
       // Implementation would go here if AI was being used
       res.json({ message: "Future AI implementation goes here." });
     } catch (error) {
       res.status(500).json({ error: "AI generation failed" });
     }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production: serve static files from dist
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    
    // SPA fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[STABLE-ENGINE] Server active at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start server:", err);
});
