import { useState, useRef, useEffect } from "react";
import { Clock, History, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useOrderStore } from "@/store/orderStore";
import ItemForm from "@/components/ItemForm";
import ItemList from "@/components/ItemList";

function formatNow() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const m = String(d.getMinutes()).padStart(2, "0");
  return `${month}月${day}日 ${h}:${m}`;
}

export default function OrderPage() {
  const navigate = useNavigate();
  const {
    currentItems,
    customerName,
    savedCustomers,
    setCustomerName,
    addItem,
    updateItem,
    removeItem,
    clearCurrent,
    submitOrder,
  } = useOrderStore();

  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const total = currentItems.reduce((sum, item) => sum + item.subtotal, 0);

  const filteredCustomers = savedCustomers.filter((c) =>
    c.includes(customerName.trim())
  );

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = () => {
    if (currentItems.length === 0) return;
    submitOrder();
  };

  const handleClear = () => {
    if (currentItems.length === 0) return;
    clearCurrent();
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col">
      {/* 顶部信息栏 */}
      <div className="bg-gradient-to-r from-blue-400 to-blue-500 px-5 pt-12 pb-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">菜摊账单</h1>
            <div className="flex items-center gap-1 mt-1 text-blue-100 text-xs">
              <Clock size={12} />
              <span>{formatNow()}</span>
            </div>
          </div>
          <button
            onClick={() => navigate("/history")}
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-white/20 text-sm active:bg-white/30 transition-colors"
          >
            <History size={16} />
            <span>历史</span>
          </button>
        </div>
        <div className="mt-3 relative" ref={suggestionsRef}>
          <div className="relative">
            <input
              type="text"
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="顾客名称（选填）"
              className="w-full h-10 px-4 pr-8 rounded-lg bg-white/20 text-white placeholder-blue-200 text-sm focus:outline-none focus:bg-white/30 transition-colors"
            />
            {customerName && (
              <button
                onClick={() => setCustomerName("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-blue-200 active:text-white"
              >
                <X size={14} />
              </button>
            )}
          </div>
          {showSuggestions && filteredCustomers.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg overflow-hidden z-10 max-h-40 overflow-y-auto">
              {filteredCustomers.map((name) => (
                <button
                  key={name}
                  onClick={() => {
                    setCustomerName(name);
                    setShowSuggestions(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 active:bg-blue-50 hover:bg-blue-50 transition-colors border-b border-gray-50 last:border-0"
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 px-4 py-4 space-y-4 pb-40">
        {/* 添加菜品 */}
        <ItemForm onAdd={addItem} />

        {/* 菜品列表 */}
        <ItemList
          items={currentItems}
          onUpdate={updateItem}
          onRemove={removeItem}
        />
      </div>

      {/* 底部固定栏 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-5 py-4">
        {currentItems.length > 0 && (
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-500">
              共 {currentItems.length} 项
            </span>
            <div className="text-lg font-bold text-gray-800">
              合计：<span className="text-blue-600">¥{total.toFixed(2)}</span>
            </div>
          </div>
        )}
        <div className="flex gap-3">
          <button
            onClick={handleClear}
            disabled={currentItems.length === 0}
            className="flex-1 h-12 rounded-xl border border-gray-300 text-gray-600 text-sm font-medium active:bg-gray-50 transition-colors disabled:opacity-40 disabled:active:bg-white"
          >
            清空
          </button>
          <button
            onClick={handleSubmit}
            disabled={currentItems.length === 0}
            className="flex-1 h-12 rounded-xl bg-blue-500 text-white text-sm font-bold active:bg-blue-600 transition-colors disabled:opacity-40 disabled:active:bg-blue-500"
          >
            出单
          </button>
        </div>
      </div>
    </div>
  );
}
