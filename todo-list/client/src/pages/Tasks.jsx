import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "./Tasks.css";

export default function Tasks()
{
//HOOKS: "Variaveis" e funcoes autorizadas para modifica-las
    //Hooks de dados
  const [tasks, setTasks] = useState([]);
  
    //Hooks de criacao
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [newTaskDeadline, setNewTaskDeadline] = useState("");

    //Hooks de edicao (Controle de qual tarefa mudar)
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editDeadline, setEditDeadline] = useState("");
  
  const navigate = useNavigate();

//CONFIGURAÇÃO DE ACESSO
  const token = localStorage.getItem("token");
  const authConfig = {
      headers: { Authorization: `Bearer ${token}` }
  };

// VIGIA: "whatchdog" (useEffect) [fica de olho no token, se ele sumir, redireciona pra login, se tiver deixa manipular as tarefas e acessar a página]
  useEffect(() =>
  {
      if (!token)
      {
          navigate("/login");
      }
      else
      {
          fetchTasks();
      }
  }, [navigate, token]);


// FUNÇÕES DE CRUD

  // BUSCAR (GET)
  const fetchTasks = async () =>
  {
      try
      {
          const response = await axios.get("http://127.0.0.1:8000/tasks", authConfig);
          setTasks(response.data.tasks || []); 
          
          //console.log("Tarefas carregadas:", response.data.tasks);
      } 
      catch (err)
      {
          console.error("Erro ao buscar tarefas:", err);
          if (err.response && err.response.status === 401)
          {
              handleLogout();
          }
      }
  };

  // CRIAR (POST)
  const handleCreateTask = async (e) =>
  {
      e.preventDefault();
      if (!newTaskTitle.trim()) return;

      const payload = {
          title: newTaskTitle.trim(),
          description: newTaskDescription.trim() || null,
          deadline: newTaskDeadline || null,
      };

      try
      {
          await axios.post("http://127.0.0.1:8000/tasks", payload, authConfig);
          
          setNewTaskTitle("");
          setNewTaskDescription("");
          setNewTaskDeadline("");
          
          fetchTasks();
          //console.log("Tarefa criada com sucesso!");
      } 
      catch (err)
      {
          console.error("Erro ao criar tarefa:", err.response?.data || err);
      }
  };

  // ATUALIZAR (PUT)
  const handleUpdateTask = async (id) =>
  {
      const payload = {
          title: editTitle.trim(),
          description: editDescription.trim() || null,
          deadline: editDeadline || null,
      };

      try
      {
          // Chamada para a rota de update do back-end 
          await axios.put(`http://127.0.0.1:8000/tasks/${id}`, payload, authConfig);
          
          setEditingTaskId(null); // Sai do modo de edicao
          fetchTasks();
          //console.log(`Tarefa ${id} atualizada com sucesso!`);
      }
      catch (err)
      {
          console.error("Erro ao atualizar tarefa:", err);
      }
  };

  // DELETAR (DELETE)
  const handleDeleteTask = async (id) =>
  {
      try
      {
          await axios.delete(`http://127.0.0.1:8000/tasks/${id}`, authConfig);
          fetchTasks();
          //console.log(`Tarefa ${id} deletada com sucesso!`);
      } 
      catch (err)
      {
          console.error("Erro ao deletar tarefa:", err);
      }
  };

  // AUXILIARES DE EDICAO
  const startEditing = (task) =>
  {
      setEditingTaskId(task.id);
      setEditTitle(task.title);
      setEditDescription(task.description || "");
      setEditDeadline(task.deadline || "");
  };

  const handleLogout = () =>
  {
      localStorage.removeItem("token");
      navigate("/login");
  };

// FUNÇÃO AUXILIAR DE RENDERIZAÇÃO
  const renderTasksList = () =>
  {
      if (tasks.length === 0)
      {
          return <p className="empty-state">☣️ Não existem tarefas no momento ☣️</p>;
      }

      return tasks.map((task) => 
      {
          // Se esta tarefa for a que tá editando, mostra o form
          if (editingTaskId === task.id)
          {
              return (
                  <li key={task.id} className="task-item">
                      <div className="edit-task-form">
                          <input 
                              type="text" 
                              value={editTitle} 
                              onChange={(e) => setEditTitle(e.target.value)} 
                              placeholder="Título"
                          />
                          <input 
                              type="text" 
                              value={editDescription} 
                              onChange={(e) => setEditDescription(e.target.value)} 
                              placeholder="Descrição"
                          />
                          <input 
                              type="date" 
                              value={editDeadline} 
                              onChange={(e) => setEditDeadline(e.target.value)} 
                          />
                          <div className="edit-actions">
                              <button onClick={() => handleUpdateTask(task.id)} className="btn-save">SALVAR</button>
                              <button onClick={() => setEditingTaskId(null)} className="btn-cancel">CANCELAR</button>
                          </div>
                      </div>
                  </li>
              );
          }

          // Se nao, mostra a visualizacao normal

          //TODO: Refatorar pra um componente TaskItem.jsx, pra nao ficar essa funcao gigante aqui dentro do Tasks.jsx
          return (
              <li key={task.id} className="task-item">
                  <div className="task-content">
                      <span className="task-title">{task.title}</span>
                      {task.description && <span className="task-desc">{task.description}</span>}
                      <div className="task-meta">
                          <span className="task-date">
                              Registrado: {new Date(task.created_at || task.createdAt).toLocaleDateString("pt-BR")}
                          </span>
                          {task.deadline && (
                              <span className="task-deadline">
                                  Prazo: {new Date(task.deadline + "T00:00:00").toLocaleDateString("pt-BR")}
                              </span>
                          )}
                      </div>
                  </div>
                  <div style={{ display: "flex", gap: "10px" }}>
                      <button onClick={() => startEditing(task)} className="btn-edit" style={{ color: "var(--biohazard-yellow)", border: "none", background: "none", cursor: "pointer" }}>
                          EDITAR
                      </button>
                      <button onClick={() => handleDeleteTask(task.id)} className="btn-delete">
                          EXCLUIR
                      </button>
                  </div>
              </li>
          );
      });
  };

  return (
    <main className="tasks-container">
      <div className="tasks-header">
        <h1>SISTEMA DE TAREFAS</h1>
        <button onClick={handleLogout} className="btn-logout">DESCONECTAR</button>
      </div>

      <form onSubmit={handleCreateTask} className="create-task-form">
        <div className="form-group">
            <input 
              type="text" 
              placeholder="Nova tarefa do centro de operações ..." 
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              required
            />
        </div>
        <div className="form-group">
            <input 
              type="text" 
              placeholder="Detalhes técnicos - (Opcional) ..." 
              value={newTaskDescription}
              onChange={(e) => setNewTaskDescription(e.target.value)}
            />
        </div>
        <div className="form-group-row">
            <label className="date-label">
                Prazo:
                <input 
                  type="date" 
                  value={newTaskDeadline}
                  onChange={(e) => setNewTaskDeadline(e.target.value)}
                />
            </label>
            <button type="submit" className="btn-add">REGISTRAR</button>
        </div>
      </form>

      <ul className="tasks-list">
        {renderTasksList()}
      </ul>
    </main>
  );
}