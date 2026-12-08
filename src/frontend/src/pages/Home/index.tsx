import "./style.css";
import Trash from "../../assets/trase.svg";
import { use } from "react";

export default function App() {
  const users = [
    {
      id: "3kn2j",
      name: "Kelven",
      age: 33,
      email: "kelvenrsilva@hotmail.com",
    },
    {
      id: "432f",
      name: "Enelva",
      age: 31,
      email: "nelvinha@hotmail.com",
    },
  ];

  return (
    <div>
      <div className="container">
        <form>
          <h1>Cadastro de Usuários</h1>
          <input type="text" name="nome" placeholder="nome" />
          <input type="number" name="idade" placeholder="idade" />
          <input type="email" name="email" placeholder="email" />
          <button type="button">Cadastrar</button>
        </form>

        {users.map((user) => (
          <div key={user.id} className="card">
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
            <button>
              <img src={Trash} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
