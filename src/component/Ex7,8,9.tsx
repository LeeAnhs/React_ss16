import React, { useState, useEffect } from "react";
import { products, Product } from "../component/product.date";
import "../style/web.css"

interface CartItem extends Product {
  cartQuantity: number;
}

const CART_KEY = "cart_storage";

function getCart(): CartItem[] {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function setCart(cart: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function ModalConfirm({
  open,
  onClose,
  onConfirm
}: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div style={{ marginBottom: 16 }}>
          Bạn có xác nhận xóa sản phẩm khỏi giỏ hàng không?
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onClose}>Hủy</button>
          <button
            style={{ background: "#e00", color: "#fff" }}
            onClick={onConfirm}
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
}

function Cart({
  cart,
  onChangeQuantity,
  onRemove,
  show,
  onClose,
  warning
}: {
  cart: CartItem[];
  onChangeQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  show: boolean;
  onClose: () => void;
  warning: string;
}) {
  const [removeId, setRemoveId] = useState<number | null>(null);

  const getMaxQ = (id: number) =>
    products.find((p) => p.id === id)?.quantity ?? 0;

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.cartQuantity,
    0
  );

  if (!show) return null;

  return (
    <div className="cart-modal">
      <div className="cart-header">
        <span>Cart</span>
        <button onClick={onClose}>✖️</button>
      </div>
      {warning && <div className="warning">{warning}</div>}
      {cart.length === 0 && <div>Chưa có sản phẩm trong giỏ</div>}
      {cart.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} width={60} height={60} />
          <div className="cart-info">
            <div>{item.name}</div>
            <div>{item.price.toLocaleString()}₫</div>
            <div>
              <button
                onClick={() => {
                  if (item.cartQuantity === 1) setRemoveId(item.id);
                  else onChangeQuantity(item.id, -1);
                }}
              >
                -
              </button>
              <span style={{ margin: "0 8px" }}>{item.cartQuantity}</span>
              <button
                onClick={() => onChangeQuantity(item.id, 1)}
                disabled={item.cartQuantity >= getMaxQ(item.id)}
              >
                +
              </button>
            </div>
          </div>
          <button
            onClick={() => setRemoveId(item.id)}
            style={{ marginLeft: 8 }}
          >
            🗑️
          </button>
        </div>
      ))}
      <div className="cart-footer">
        <b>Tổng tiền:</b> {total.toLocaleString()}₫
      </div>
      <ModalConfirm
        open={removeId !== null}
        onClose={() => setRemoveId(null)}
        onConfirm={() => {
          if (removeId !== null) onRemove(removeId);
          setRemoveId(null);
        }}
      />
    </div>
  );
}

const Web = () => {
  const [cart, setCartState] = useState<CartItem[]>(getCart());
  const [showCart, setShowCart] = useState(false);
  const [warning, setWarning] = useState("");

  useEffect(() => {
    setCart(cart);
  }, [cart]);

  const handleAdd = (product: Product) => {
    setWarning("");
    setCartState((prev) => {
      const found = prev.find((i) => i.id === product.id);
      const stock = products.find((p) => p.id === product.id)?.quantity || 0;
      if (!found) {
        if (stock < 1) {
          setWarning("Số lượng sản phẩm trong kho không đủ");
          return prev;
        }
        return [...prev, { ...product, cartQuantity: 1 }];
      } else {
        if (found.cartQuantity + 1 > stock) {
          setWarning("Số lượng sản phẩm trong kho không đủ");
          return prev;
        }
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        );
      }
    });
  };

  const handleChangeQ = (id: number, delta: number) => {
    setWarning("");
    setCartState((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const stock = products.find((p) => p.id === id)?.quantity || 0;
            if (delta === 1 && item.cartQuantity + 1 > stock) {
              setWarning("Số lượng sản phẩm trong kho không đủ");
              return item;
            }
            return { ...item, cartQuantity: item.cartQuantity + delta };
          }
          return item;
        })
        .filter((item) => item.cartQuantity > 0)
    );
  };

  const handleRemove = (id: number) => {
    setCartState((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div>
      <div className="header">
        <h2>Danh sách sản phẩm</h2>
        <div
          className="cart-icon"
          onClick={() => setShowCart((s) => !s)}
          style={{ cursor: "pointer" }}
        >
          🛒 <span>{cart.reduce((s, i) => s + i.cartQuantity, 0)}</span>
        </div>
      </div>
      <div className="product-list">
        {products.map((product) => (
          <div className="product-item" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
              width={120}
              height={120}
            />
            <h4>{product.name}</h4>
            <p>{product.price.toLocaleString()}₫</p>
            <button onClick={() => handleAdd(product)}>
              Thêm vào giỏ hàng
            </button>
          </div>
        ))}
      </div>
      <Cart
        cart={cart}
        onChangeQuantity={handleChangeQ}
        onRemove={handleRemove}
        show={showCart}
        onClose={() => setShowCart(false)}
        warning={warning}
      />
    </div>
  );
};

export default Web;