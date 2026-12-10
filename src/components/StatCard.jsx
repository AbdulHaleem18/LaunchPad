function StatCard({ title, value, description }) {
  return (
    <div className="stat-card">
      <p className="text-xl font-bold ">{title}</p>
      <h2 className="text-l mt-1 ml-1">{value}</h2>
      <span className="mt-2">{description}</span>
    </div>
  )
}

export default StatCard