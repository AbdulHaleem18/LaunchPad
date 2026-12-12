
import { useState, useEffect } from 'react'
import DashboardLayout from '../Layouts/DashboardLayout'
import Header from '../components/Header'

function Preparation() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('launchpad-tasks')
    return savedTasks ? JSON.parse(savedTasks) : []
  })

  const [taskName, setTaskName] = useState('')
  const [category, setCategory] = useState('React')

  useEffect(() => {
    localStorage.setItem('launchpad-tasks', JSON.stringify(tasks))
  }, [tasks])

  function handleAddTask(event) {
    event.preventDefault()

    if (!taskName.trim()) return

    const newTask = {
      id: Date.now(),
      title: taskName.trim(),
      category: category,
      completed: false,
    }

    setTasks((prev) => [newTask, ...prev])
    setTaskName('')
  }

  function handleToggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  function handleDeleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const completedTasks = tasks.filter((task) => task.completed).length

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100)

  return (
    <DashboardLayout>
    <div className='p-3'>

      <div className="mb-8">
        <p className="mb-2 flex items-center gap-2 text-xs font-bold text-slate-400">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-violet-600">Preparations</span>
        </p>

        <h1 className="text-2xl font-bold text-slate-900">
          Preparation Planner
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Organize your learning and stay consistent with your goals.
        </p>
      </div>

      {/* Progress Card */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 p-6 text-white shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-violet-100">Overall Progress</p>
            <h2 className="mt-2 text-3xl font-bold">{progress}%</h2>
            <p className="mt-1 text-sm text-violet-100">
              {completedTasks} of {tasks.length} tasks completed
            </p>
          </div>

          <div className="text-4xl">🎯</div>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Add Task */}
      <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">
          Add a Preparation Task
        </h2>

        <form
          onSubmit={handleAddTask}
          className="flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={taskName}
            onChange={(e) => setTaskName(e.target.value)}
            placeholder="e.g. Practice React useEffect"
            className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-violet-500"
          >
            <option>React</option>
            <option>JavaScript</option>
            <option>Python</option>
            <option>SQL</option>
            <option>DSA</option>
            <option>Interview</option>
            <option>Other</option>
          </select>

          <button
            type="submit"
            className="rounded-xl bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            + Add Task
          </button>
        </form>
      </div>

      {/* Task List */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            Your Tasks
          </h2>

          <span className="text-sm text-slate-500">
            {tasks.length} total
          </span>
        </div>

        {tasks.length > 0 ? (
          <div className="divide-y divide-slate-100">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 py-4"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                  className="h-5 w-5 accent-violet-600"
                />

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-medium ${
                      task.completed
                        ? 'text-slate-400 line-through'
                        : 'text-slate-800'
                    }`}
                  >
                    {task.title}
                  </p>

                  <span className="mt-1 inline-block rounded-md bg-violet-50 px-2 py-1 text-xs text-violet-700">
                    {task.category}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="rounded-lg px-3 py-2 text-xs font-medium text-red-500 transition hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center">
            <p className="text-lg font-semibold text-slate-700">
              No tasks yet
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Add your first preparation task to get started.
            </p>
          </div>
        )}
      </div>
    </div>
    </DashboardLayout>
  )
}

export default Preparation
