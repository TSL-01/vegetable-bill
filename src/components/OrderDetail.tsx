import { useRef, useState } from "react";
import { Share2, Download, X, CheckCircle } from "lucide-react";
import html2canvas from "html2canvas-pro";
import type { Order } from "@/types";

interface OrderDetailProps {
  order: Order;
  onClose: () => void;
  onDelete: (id: string) => void;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

export default function OrderDetail({ order, onClose, onDelete }: OrderDetailProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [sharing, setSharing] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  const handleShare = async () => {
    if (!cardRef.current) return;
    setSharing(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
      });
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png")
      );
      if (!blob) return;

      const file = new File([blob], `账单_${order.customerName || "未命名"}.png`, {
        type: "image/png",
      });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "菜摊账单",
        });
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `账单_${order.customerName || "未命名"}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      setShareSuccess(true);
      setTimeout(() => setShareSuccess(false), 2000);
    } catch (err) {
      console.error("分享失败:", err);
    } finally {
      setSharing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center">
      <div className="bg-gray-50 w-full max-w-lg rounded-t-2xl max-h-[90vh] flex flex-col animate-slide-up">
        {/* 头部 */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">账单详情</h2>
          <button onClick={onClose} className="p-1 text-gray-400">
            <X size={22} />
          </button>
        </div>

        {/* 账单卡片 */}
        <div className="flex-1 overflow-y-auto p-5">
          <div
            ref={cardRef}
            className="bg-white rounded-xl p-5 shadow-sm"
          >
            <div className="text-center mb-4">
              <div className="text-lg font-bold text-blue-600">菜摊账单</div>
              <div className="text-xs text-gray-400 mt-1">{formatDate(order.datetime)}</div>
              {order.customerName && (
                <div className="text-sm text-gray-600 mt-1">
                  顾客：{order.customerName}
                </div>
              )}
            </div>

            <div className="border-t border-dashed border-gray-200 pt-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center py-2 text-sm"
                >
                  <span className="text-gray-700">{item.name}</span>
                  <span className="text-gray-400">
                    {item.price}×{item.weight}
                  </span>
                  <span className="text-gray-800 font-medium">
                    ¥{item.subtotal.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 mt-2 pt-3 flex justify-between items-center">
              <span className="font-bold text-gray-800">合计</span>
              <span className="text-xl font-bold text-blue-600">
                ¥{order.totalAmount.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* 底部操作 */}
        <div className="px-5 py-4 border-t border-gray-100 flex gap-3">
          <button
            onClick={() => {
              onDelete(order.id);
              onClose();
            }}
            className="flex-1 h-12 rounded-xl border border-red-200 text-red-500 text-sm font-medium active:bg-red-50 transition-colors"
          >
            删除账单
          </button>
          <button
            onClick={handleShare}
            disabled={sharing}
            className="flex-1 h-12 rounded-xl bg-blue-500 text-white text-sm font-medium active:bg-blue-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {shareSuccess ? (
              <>
                <CheckCircle size={16} />
                已保存
              </>
            ) : (
              <>
                <Download size={16} />
                {sharing ? "生成中..." : "保存图片"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
