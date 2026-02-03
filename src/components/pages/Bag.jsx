const Bag = ({ bag, removeFromBag, checkout }) => {
  const total = bag.reduce((sum, g) => sum + (g.price || 0), 0);

  return (
    <div className="bag-page">
      <h2>My Bag</h2>

      {bag.length === 0 ? (
        <p>Your bag is empty</p>
      ) : (
        <>
          <div className="bag-table">
            <div className="bag-row bag-header">
              <div className="bag-col item">Item</div>
              <div className="bag-col price">Price</div>
              <div className="bag-col action">Action</div>
            </div>

            {bag.map(game => (
              <div key={game.id} className="bag-row">
                <div className="bag-col item">
                  <img src={game.image} alt={game.title} />
                  <div className="item-info">
                    <h3>{game.title}</h3>
                  </div>
                </div>

                <div className="bag-col price">
                  {game.price > 0 ? `$${game.price.toFixed(2)}` : "FREE"}
                </div>

                <div className="bag-col action">
                  <button className="remove-btn" onClick={() => removeFromBag(game.id)}>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bag-summary">
            <div className="summary-row">
              <div className="summary-label">Total:</div>
              <div className="summary-value">${total.toFixed(2)}</div>
            </div>

            <button className="checkout-btn" onClick={checkout} disabled={bag.length === 0}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Bag;
