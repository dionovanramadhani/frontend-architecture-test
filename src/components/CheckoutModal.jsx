import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, Truck, ShieldCheck, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export function CheckoutModal({ isOpen, onClose, cartItems, onCheckoutSuccess }) {
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const formatPrice = (price) => {
    return new Intl.NumberFormat('zh-TW', { style: 'currency', currency: 'TWD', maximumFractionDigits: 0 }).format(price);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API processing delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      // Trigger Confetti Celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Reset after delay
      setTimeout(() => {
        onCheckoutSuccess();
        setIsSuccess(false);
        onClose();
      }, 2500);
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          className="close-btn"
          style={{ position: 'absolute', right: '1.2rem', top: '1.2rem' }}
          onClick={onClose}
          disabled={isSubmitting}
        >
          <X size={20} />
        </button>

        {isSuccess ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <CheckCircle size={64} color="var(--accent-emerald)" style={{ marginBottom: '1rem' }} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>訂單建立成功！</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              感謝您的購買，我們已收到您的訂單，將於 24 小時內儘速為您安排出貨。
            </p>
            <div style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 600 }}>
              訂單編號: #ORD-{Math.floor(100000 + Math.random() * 900000)}
            </div>
          </div>
        ) : (
          <div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Truck size={22} color="var(--primary)" /> 結帳與配送資訊
            </h2>

            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                <span>商品數量</span>
                <span>{cartItems.reduce((acc, c) => acc + c.quantity, 0)} 件</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 700 }}>
                <span>應付總額</span>
                <span style={{ color: 'var(--primary)' }}>{formatPrice(totalAmount)}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  收件人姓名 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="請輸入收件人姓名"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="search-input"
                  style={{ padding: '0.6rem 0.9rem' }}
                />
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  聯絡電話 *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="請輸入手機號碼 (如 0912345678)"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="search-input"
                  style={{ padding: '0.6rem 0.9rem' }}
                />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                  配送地址 *
                </label>
                <input
                  type="text"
                  required
                  placeholder="請輸入完整收件地址"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="search-input"
                  style={{ padding: '0.6rem 0.9rem' }}
                />
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  付款方式
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                  {[
                    { id: 'credit', label: '信用卡' },
                    { id: 'linepay', label: 'LINE Pay' },
                    { id: 'cod', label: '貨到付款' }
                  ].map((method) => (
                    <button
                      type="button"
                      key={method.id}
                      className={`category-btn ${paymentMethod === method.id ? 'active' : ''}`}
                      onClick={() => setPaymentMethod(method.id)}
                      style={{ textAlign: 'center', width: '100%', padding: '0.5rem 0.2rem' }}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="checkout-btn"
                disabled={isSubmitting}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>處理交易中...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={18} />
                    <span>確認下單付款 ({formatPrice(totalAmount)})</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
