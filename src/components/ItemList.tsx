import { Pencil, Trash2, Check, X } from "lucide-react";
import { useState } from "react";
import type { OrderItem } from "@/types";

interface ItemListProps {
  items: OrderItem[];
  onUpdate: (id: string, name: string, price: number, weight: number) => void;
  onRemove: (id: string) => void;
}

export default function ItemList({ items, onUpdate, onRemove }: ItemListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editWeight, setEditWeight] = useState("");

  const startEdit = (item: OrderItem) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditPrice(String(item.price));
    setEditWeight(String(item.weight));
  };

  const confirmEdit = () => {
    if (!editingId) return;
    const p = parseFloat(editPrice);
    const w = parseFloat(editWeight);
    if (!editName.trim() || isNaN(p) || p <= 0 || isNaN(w) || w <= 0) return;
    onUpdate(editingId, editName.trim(), p, w);
    setEditingId(null);
  };

  const cancelEdit = () => setEditingId(null);

  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        还没有添加菜品，在上方输入菜名和价格开始吧
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-xl px-4 py-3 shadow-sm flex items-center gap-3"
        >
          {editingId === item.id ? (
            <>
              <div className="flex-1 flex gap-2 items-center">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="flex-1 h-9 px-2 rounded-lg border border-blue-300 text-sm focus:outline-none"
                />
                <input
                  type="number"
                  inputMode="decimal"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="w-20 h-9 px-2 rounded-lg border border-blue-300 text-sm focus:outline-none"
                  step="0.1"
                />
                <input
                  type="number"
                  inputMode="decimal"
                  value={editWeight}
                  onChange={(e) => setEditWeight(e.target.value)}
                  className="w-16 h-9 px-2 rounded-lg border border-blue-300 text-sm focus:outline-none"
                  step="0.1"
                />
              </div>
              <button
                onClick={confirmEdit}
                className="p-2 text-green-500 active:text-green-600"
              >
                <Check size={18} />
              </button>
              <button
                onClick={cancelEdit}
                className="p-2 text-gray-400 active:text-gray-500"
              >
                <X size={18} />
              </button>
            </>
          ) : (
            <>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-800 text-sm truncate">
                  {item.name}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {item.price}元/斤 × {item.weight}斤
                </div>
              </div>
              <div className="text-blue-600 font-semibold text-sm whitespace-nowrap">
                ¥{item.subtotal.toFixed(2)}
              </div>
              <button
                onClick={() => startEdit(item)}
                className="p-2 text-gray-400 active:text-blue-500 transition-colors"
              >
                <Pencil size={16} />
              </button>
              <button
                onClick={() => onRemove(item.id)}
                className="p-2 text-gray-400 active:text-red-500 transition-colors"
              >
                <Trash2 size={16} />
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
