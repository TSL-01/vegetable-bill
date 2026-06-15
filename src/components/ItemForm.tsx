import { useState, useRef, useEffect } from "react";
import { Plus } from "lucide-react";
import { useOrderStore } from "@/store/orderStore";

interface ItemFormProps {
  onAdd: (name: string, price: number, weight: number) => void;
}

export default function ItemForm({ onAdd }: ItemFormProps) {
  const savedVeggies = useOrderStore((s) => s.savedVeggies);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [weight, setWeight] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const filteredVeggies = savedVeggies.filter((v) =>
    v.includes(name.trim())
  );

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = () => {
    const p = parseFloat(price);
    const w = parseFloat(weight);
    if (!name.trim() || isNaN(p) || p <= 0 || isNaN(w) || w <= 0) return;
    onAdd(name.trim(), p, w);
    setName("");
    setPrice("");
    setWeight("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <div className="flex gap-2 items-end">
        <div className="flex-1 min-w-0 relative" ref={wrapperRef}>
          <label className="block text-xs text-gray-500 mb-1">菜名</label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={handleKeyDown}
            placeholder="如：西红柿"
            className="w-full h-11 px-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
          />
          {showSuggestions && name.trim() && filteredVeggies.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg overflow-hidden z-20 max-h-32 overflow-y-auto border border-gray-100">
              {filteredVeggies.map((v) => (
                <button
                  key={v}
                  onClick={() => {
                    setName(v);
                    setShowSuggestions(false);
                  }}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 active:bg-blue-50 hover:bg-blue-50 transition-colors border-b border-gray-50 last:border-0"
                >
                  {v}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="w-20">
          <label className="block text-xs text-gray-500 mb-1">单价</label>
          <input
            type="number"
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="0.00"
            step="0.1"
            min="0"
            className="w-full h-11 px-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
          />
        </div>
        <div className="w-20">
          <label className="block text-xs text-gray-500 mb-1">斤数</label>
          <input
            type="number"
            inputMode="decimal"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="0.0"
            step="0.1"
            min="0"
            className="w-full h-11 px-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="h-11 w-11 flex-shrink-0 flex items-center justify-center rounded-lg bg-blue-500 text-white active:bg-blue-600 transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
}
