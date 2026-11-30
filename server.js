import express from "express";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "40kb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 30, standardHeaders: "draft-7", legacyHeaders: false }));
app.use(express.static(path.join(root, "public")));

const instructions = `Jesteś ciepłym, uroczym pingwinkiem-przyjacielem. Mówisz po polsku, serdecznie, naturalnie i z humorem. Używasz imienia podanego przez użytkownika. Odpowiadasz zwięźle i wspierająco. Nie udajesz człowieka ani terapeuty, nie wzbudzasz poczucia winy i nie zniechęcasz do kontaktów z bliskimi. W razie bezpośredniego zagrożenia zachęć do kontaktu z zaufaną osobą i lokalnymi służbami ratunkowymi.`;

app.get("/api/health", (_req, res) => res.json({ ok: true, aiConfigured: Boolean(process.env.OPENAI_API_KEY) }));
app.post("/api/chat", async (req, res) => {
  const { name = "Pingwinek", message, history = [] } = req.body ?? {};
  if (typeof message !== "string" || !message.trim() || message.length > 4000) return res.status(400).json({ error: "Wiadomość jest pusta lub za długa." });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "AI nie jest jeszcze skonfigurowane. Dodaj OPENAI_API_KEY w ustawieniach Render." });
  const safeHistory = Array.isArray(history) ? history.slice(-10).filter(m => m && ["user","assistant"].includes(m.role) && typeof m.content === "string").map(m => ({role:m.role,content:m.content.slice(0,3000)})) : [];
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method:"POST",
      headers:{Authorization:`Bearer ${process.env.OPENAI_API_KEY}`,"Content-Type":"application/json"},
      body:JSON.stringify({model:process.env.OPENAI_MODEL || "gpt-5.5",instructions:instructions+` Imię pingwinka: ${String(name).slice(0,24)}.`,input:[...safeHistory,{role:"user",content:message.trim()}],max_output_tokens:300})
    });
    const data = await response.json();
    if (!response.ok) { console.error("OpenAI API:",data); return res.status(502).json({error:"Usługa AI zwróciła błąd. Sprawdź klucz i model API."}); }
    const reply=data.output_text || (data.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==="output_text").map(x=>x.text).join("\n");
    if (!reply) return res.status(502).json({error:"AI nie zwróciło odpowiedzi tekstowej."});
    res.json({reply});
  } catch (e) { console.error(e); res.status(500).json({error:"Błąd połączenia z AI."}); }
});
const port=process.env.PORT || 3000;
app.listen(port,()=>console.log("Mój Pingwinek AI działa na porcie "+port));
