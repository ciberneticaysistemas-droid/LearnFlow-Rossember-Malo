export default function StatCard({ icon: Icon, label, value, trend, color = 'blue' }) {
  const colorMap = {
    blue: 'from-neon-blue/20 to-neon-blue/5 border-neon-blue/30 text-neon-blue',
    violet: 'from-neon-violet/20 to-neon-violet/5 border-neon-violet/30 text-neon-violet',
    green: 'from-neon-green/20 to-neon-green/5 border-neon-green/30 text-neon-green',
    pink: 'from-neon-pink/20 to-neon-pink/5 border-neon-pink/30 text-neon-pink',
    orange: 'from-neon-orange/20 to-neon-orange/5 border-neon-orange/30 text-neon-orange',
  }

  return (
    <div className={`bg-gradient-to-br ${colorMap[color]} border rounded-2xl p-5 card-hover`}>
      <div className="flex items-center justify-between mb-3">
        <Icon className="w-6 h-6" />
        {trend && (
          <span className="text-xs font-medium text-gray-400">{trend}</span>
        )}
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-gray-400 mt-1">{label}</p>
    </div>
  )
}
