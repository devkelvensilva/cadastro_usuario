import express from "express";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import cors from "cors";

const app = express();
app.use(cors()); // libera requisições de outras origens (em dev)
app.use(express.json());

const port = 3000;
const usersFilePath = path.resolve("users.json");

// Lê os usuários do arquivo; se o arquivo ainda não existir, retorna []
async function readUsers() {
  try {
    const data = await fs.readFile(usersFilePath, "utf-8");
    const users = JSON.parse(data);

    // Garante que os dados mock antigos sem "id" ganhem um ID e sejam salvos
    let updated = false;
    const usersWithId = users.map((user) => {
      if (!user.id) {
        updated = true;
        return { id: crypto.randomUUID(), ...user };
      }
      return user;
    });

    if (updated) {
      await writeUsers(usersWithId);
    }

    return usersWithId;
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

    const newUser = {
      id: req.body.id || crypto.randomUUID(),
      name: req.body.name,
      age: Number(req.body.age),
      email: req.body.email,
    };

    users.push(newUser);
    await writeUsers(users);

    res.status(201).json(newUser);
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

app.delete("/usuarios/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const users = await readUsers();
    const filteredUsers = users.filter((user) => String(user.id) !== String(id));

    await writeUsers(filteredUsers);

    res.status(200).json({ message: "Usuário deletado com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: "Erro ao deletar usuário do arquivo" });
  }
});

app.listen(port, () => {
  console.log(`servidor rodando na porta ${port}`);
});