
function Card(props) {
  const { isFlipped, isMatched, item, onCardClick, index } = props;
  const className = `card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}`.trim();
  return (
    <div className={className} onClick={() => onCardClick(index)}>
      <div className="card-inner">
        <div className="card-front">?</div>
        <div className="card-back">{item}</div>
      </div>
    </div>
  )
}

export default Card