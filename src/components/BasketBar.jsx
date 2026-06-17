function BasketBar({ label, percentage, color }) {
  return (
    <div className="basket-item">
      <span>{label}</span>
      <div className="progress-track">
        <div className="progress-fill" style={{width: percentage + '%', backgroundColor: color}}></div>
      </div>
      <span>{percentage}%</span>
    </div>
  )
}

export default BasketBar