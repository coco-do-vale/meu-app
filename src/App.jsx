import { useEffect, useState } from 'react'

const API = 'http://localhost/api/tarefas.php'

function App() {
  const [tarefas, setTarefas] = useState([])
  const [titulo, setTitulo] = useState('')
  const [erro, setErro] = useState('')

  async function carregar() {
    try {
      const resp = await fetch(API)
      if (!resp.ok) throw new Error()
      setTarefas(await resp.json())
      setErro('')
    } catch {
      setErro('Não foi possível carregar as tarefas. A API está rodando?')
    }
  }

  useEffect(() => {
    carregar()
  }, [])

  async function adicionar(e) {
    e.preventDefault()
    if (!titulo.trim()) return

    const resp = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo }),
    })

    if (resp.ok) {
      setTitulo('')
      carregar()
    } else {
      setErro('Erro ao salvar a tarefa.')
    }
  }
    async function alternar(tarefa) {
    await fetch(API, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: tarefa.id,
        concluida: tarefa.concluida == 1 ? 0 : 1,
      }),
    })
    carregar()
  }

    async function excluir(tarefa) {
    if (!window.confirm(`Excluir "${tarefa.titulo}"?`)) return

    await fetch(`${API}?id=${tarefa.id}`, { method: 'DELETE' })
    carregar()
  }

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Minhas tarefas</h1>

      <form onSubmit={adicionar} style={{ display: 'flex', gap: 8 }}>
        <input
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Nova tarefa..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Adicionar</button>
      </form>

      {erro && <p style={{ color: 'red' }}>{erro}</p>}
      <ul>
        {tarefas.map((t) => (
          <li key={t.id}>
            <input type="checkbox" checked={t.concluida == 1} onChange={() => alternar(t)} />
            {t.titulo}
            <button onClick={() => excluir(t)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App