function MatchCard(props) {
  return (
    <div>
      <h2>{props.match}</h2>
      <p>{props.venue}</p>
      <p>Price: ₹{props.price}</p>
    </div>
  );
}

export default MatchCard;