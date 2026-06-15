import { useState } from "react";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useOrderStore } from "@/store/orderStore";
import OrderDetail from "@/components/OrderDetail";
import type { Order } from "@/types";

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function groupByDate(orders: Order[]) {
  const groups: Record<string, Order[]> = {};
  for (const order of orders) {
    const date = formatDate(order.datetime);
    if (!groups[date]) groups[date] = [];
    groups[date].push(order);
  }
  return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a));
}

export default function HistoryPage() {
  const navigate = useNavigate();
  const { orders, deleteOrder } = useOrderStore();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const grouped = groupByDate(orders);

  return (
    <div className="min-h-screen bg-blue-50">
      {/* 顶部 */}
      <div className="bg-gradient-to-r from-blue-400 to-blue-500 px-5 pt-12 pb-5 text-white">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/")}
            className="p-1 active:bg-white/20 rounded-lg transition-colors"
          >
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-xl font-bold">历史记录</h1>
        </div>
        <div className="mt-2 text-blue-100 text-sm">
          共 {orders.length} 笔账单
        </div>
      </div>

      {/* 列表 */}
      <div className="px-4 py-4 space-y-5">
        {grouped.length === 0 ? (
          <div className="text-center py-16 text-gray-400 text-sm">
            暂无历史账单
          </div>
        ) : (
          grouped.map(([date, dateOrders]) => (
            <div key={date}>
              <div className="text-xs text-gray-400 font-medium mb-2 px-1">
                {date}
              </div>
              <div className="space-y-2">
                {dateOrders.map((order) => (
                  <button
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="w-full bg-white rounded-xl px-4 py-3 shadow-sm flex items-center gap-3 active:bg-gray-50 transition-colors text-left"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 truncate">
                        {order.customerName || "未命名顾客"}
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">
                        {formatTime(order.datetime)} · {order.items.length}项
                      </div>
                    </div>
                    <div className="text-blue-600 font-bold text-sm">
                      ¥{order.totalAmount.toFixed(2)}
                    </div>
                    <ChevronRight size={16} className="text-gray-300" />
                  </button>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* 详情弹窗 */}
      {selectedOrder && (
        <OrderDetail
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onDelete={deleteOrder}
        />
      )}
    </div>
  );
}
