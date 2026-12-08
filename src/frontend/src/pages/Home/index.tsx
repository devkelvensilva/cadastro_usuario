import { useEffect, useRef, useState } from "react";
import "./style.css";
import Trash from "../../assets/trase.svg";
import api from "../../services/api";

interface User {
  id?: number | string;
  name: string;
  age: number | string;
  email: string;
}

export default function App() {
  const [users, setUsers] = useState<User[]>([]);

  const inputName = useRef<HTMLInputElement>(null);
  const inputAge = useRef<HTMLInputElement>(null);
  const inputEmail = useRef<HTMLInputElement>(null);

  async function refreshUsers() {
    try {
      const response = await api.get<User[]>("/usuarios");
      setUsers(response.data);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    }
  }

  async function createUsers() {
    try {
      const newUser: User = {
        id: crypto.randomUUID(),
        name: inputName.current?.value ?? "",
        age: Number(inputAge.current?.value ?? 0),
        email: inputEmail.current?.value ?? "",
      };

      await api.post("/usuarios", newUser);

      if (inputName.current) inputName.current.value = "";
      if (inputAge.current) inputAge.current.value = "";
      if (inputEmail.current) inputEmail.current.value = "";

      await refreshUsers();
    } catch (error) {
      console.error("Erro ao cadastrar usuário:", error);
    }
  }

  async function deleteUsers(id?: number | string) {
    if (!id) {
      console.warn("Usuário sem ID para excluir.");
      return;
    }

    try {
      await api.delete(`/usuarios/${id}`);
      await refreshUsers();
    } catch (error) {
      console.error("Erro ao deletar usuário:", error);
    }
  }

  useEffect(() => {
    let ignore = false;

    async function fetchInitialUsers() {
      try {
        const response = await api.get<User[]>("/usuarios");
        if (!ignore) {
          setUsers(response.data);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Erro ao buscar usuários:", error);
        }
      }
    }

    fetchInitialUsers();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div>
      <div className="container">
        <form>
          <h1>Cadastro de Usuários</h1>
          <input type="text" name="nome" placeholder="nome" ref={inputName} />
          <input type="number" name="idade" placeholder="idade" ref={inputAge} />
          <input type="email" name="email" placeholder="email" ref={inputEmail} />
          <button type="button" onClick={createUsers}>
            Cadastrar
          </button>
        </form>

        {users.map((user, index) => (
          <div key={user.id ?? index} className="card">
            <div>
              <p>
                Nome: <span>{user.name}</span>
              </p>
              <p>
                Idade: <span>{user.age}</span>
              </p>
              <p>
                Email: <span>{user.email}</span>
              </p>
            </div>
            <button type="button" onClick={() => deleteUsers(user.id)}>
              <img src={Trash} alt="Excluir usuário" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}