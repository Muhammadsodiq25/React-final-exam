import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../../store/cartSlice";

const CartPage = () => {
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  console.log(items);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Sizning savatingiz</h2>
      {items.length === 0 ? (
        <p>Savat bo'sh. Mahsulot qo'shing!</p>
      ) : (
        <>
          <div
            style={{
              padding: "50px",
              borderRadius: "10px",
              marginTop: "30px",
              display: "flex",
              width: "100%",
              gap: "50px",
              flexWrap: "wrap",
            }}
          >
            {items.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "start",
                  justifyContent: "space-between",
                  borderBottom: "1px solid #eee",
                  padding: "15px",
                  background: "white",
                  flexDirection: "column",
                  maxWidth: "20%",
                  borderRadius: "8px",
                  gap: "10px",
                }}
              >
                <img src={item.imgUrl} width="100%" alt="img" />
                <div
                  style={{
                    display: "flex",
                    width: "100%",
                    alignItems: "start",
                    gap: "10px",
                    flexDirection: "column",
                  }}
                >
                  <h4
                    style={{
                      fontFamily: "sans-serif",
                      fontWeight: "600",
                      fontSize: "18px",
                      color: "#F1117E",
                    }}
                  >
                    {item.name}
                  </h4>
                  <p>
                    {item.quantity} x ${item.price}
                  </p>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  style={{
                    color: "white",
                    width: "100%",
                    background: "red",
                    border: "none",
                    cursor: "pointer",
                    padding: "10px",
                    fontFamily: "sans-serif",
                    fontWeight: "600",
                    fontSize: "16px",
                    borderRadius: "10px",
                  }}
                >
                  O'chirish
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
