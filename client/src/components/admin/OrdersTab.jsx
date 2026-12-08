import React, { useEffect, useState } from 'react';
import api from '../../api/client';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';

const STATUSES = ['Pending', 'Confirmed', 'Crafting', 'Shipped', 'Delivered', 'Cancelled'];

export default function OrdersTab() {
  const { settings } = useStore();
  const sym = settings?.currencySymbol || '₹';
  const code = settings?.currencyCode || 'INR';
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = () => {
    setLoading(true);
    api
      .get('/orders')
      .then((res) => setOrders(res.data.orders || []))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/orders/${id}/status`, { status });
    setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)));
  };

  if (loading) return <p className="text-sm text-[#6E655F]">Loading orders...</p>;

  return (
    <div className="space-y-4">
      {orders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-[#ECE4D7] p-12 text-center">
          <p className="font-serif text-xl text-[#141210]">No orders or inquiries yet</p>
          <p className="text-sm text-[#6E655F] mt-1">
            Customer checkouts and bespoke consultation requests will appear here.
          </p>
        </div>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-2xl border border-[#ECE4D7] p-5 sm:p-6 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-[#F3EDE2]">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="font-serif text-lg font-semibold">{order.orderNumber}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wider bg-[#F3EDE2] text-[#9E7B34] font-semibold">
                    {order.orderType === 'bespoke_inquiry' ? 'Bespoke Inquiry' : 'Order'}
                  </span>
                </div>
                <p className="text-xs text-[#6E655F] mt-0.5">
                  {order.customer.name} • {order.customer.email} • {order.customer.phone}
                </p>
              </div>

              <div className="flex items-center gap-3">
                {order.total > 0 && (
                  <span className="font-serif text-lg font-semibold">
                    {formatCurrency(order.total, sym, code)}
                  </span>
                )}
                <select
                  value={order.status}
                  onChange={(e) => updateStatus(order._id, e.target.value)}
                  className="px-3 py-1.5 rounded-full border border-[#DED4C4] text-xs font-semibold bg-[#FAF7F2]"
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {order.items?.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-[#FAF7F2] text-xs"
                  >
                    <img
                      src={item.image || '/images/ring-solitaire.jpg'}
                      alt={item.name}
                      className="w-11 h-11 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-[#141210]">{item.name}</p>
                      <p className="text-[#6E655F]">
                        Qty: {item.quantity} {item.selectedSize ? `• ${item.selectedSize}` : ''}
                        {item.engraving ? ` • “${item.engraving}”` : ''}
                      </p>
                    </div>
                    <span className="font-semibold">
                      {formatCurrency(item.unitPrice * item.quantity, sym, code)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {order.notes && (
              <p className="text-xs text-[#59514B] bg-[#FAF7F2] p-3 rounded-xl">
                <strong>Client Note:</strong> {order.notes}
              </p>
            )}
          </div>
        ))
      )}
    </div>
  );
}
