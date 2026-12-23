

function MetricCard({ icon, title, value, description }) {
  return (
    <div className="bg-[#fafafa] border border-gray-400 rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-center gap-3">
        {icon}
       <h1 className="text-md">{title}</h1>
      </div>
      <p className="text-4xl text-[#354F52] text-center">{value}</p>
      <p className="text-sm text-gray-600 text-center">{description}</p>
    </div>
  )
}

export default MetricCard
