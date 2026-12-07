import express from "express";
import fs from "node:fs/promises";
import path from "node:path";

const app = express();
app.use(express.json());

const port = 3000;
const usersFilePath = path.resolve("users.json");

// Lê os usuários do arquivo; se o arquivo ainda não existir, retorna []
async function readUsers() {
  try {
    const data = await fs.readFile(usersFilePath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") {
      return [];
    }
    throw err;
  }
}

// Salva a lista atualizada no arquivo
async function writeUsers(users) {
  await fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), "utf-8");
}

app.post("/usuarios", async (req, res) => {
  try {
    const users = await readUsers();
    users.push(req.body);
    await writeUsers(users);

    res.status(201).json(users);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao salvar usuário no arquivo" });
  }
});

app.get("/usuarios", async (req, res) => {
  try {
    const users = await readUsers();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ erro: "Erro ao ler usuários do arquivo" });
  }
});

app.listen(port, () => {
  console.log(`servidor rodando na porta ${port}`);
});
