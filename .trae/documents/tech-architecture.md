# 菜摊账单 App — 技术架构文档

## 1. 架构设计

```mermaid
flowchart TD
    A["前端 React App"] --> B["Zustand 状态管理"]
    B --> C["localStorage 持久化"]
    A --> D["html2canvas 图片生成"]
    A --> E["Web Share API 分享"]
```

纯前端架构，无需后端服务。数据通过 localStorage 持久化存储在用户手机本地。

## 2. 技术说明
- **前端**：React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**：vite-init（react-ts 模板）
- **后端**：无
- **数据库**：localStorage（浏览器本地存储）
- **状态管理**：Zustand
- **图片生成**：html2canvas
- **分享功能**：Web Share API（不支持时降级为下载图片）

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 出单页面（主页面） |
| /history | 历史记录页面 |

## 4. API 定义
无后端 API，所有数据操作在前端完成。

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    Order {
        string id PK
        string customerName
        string datetime
        number totalAmount
    }
    OrderItem {
        string id PK
        string orderId FK
        string name
        number price
        number weight
        number subtotal
    }
    Order ||--o{ OrderItem : contains
```

### 5.2 数据定义

**Order（账单）**
| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | 唯一标识，UUID |
| customerName | string | 顾客名称 |
| datetime | string | 出单时间，ISO 格式 |
| totalAmount | number | 总金额 |

**OrderItem（菜品项）**
| 字段 | 类型 | 说明 |
|------|------|------|
| id | string | 唯一标识，UUID |
| orderId | string | 所属账单 ID |
| name | string | 菜名 |
| price | number | 单价（元/斤） |
| weight | number | 斤数 |
| subtotal | number | 小计（price × weight） |

### 5.3 localStorage 存储结构
- Key: `vegetable-orders`
- Value: JSON 序列化的 Order 数组（含嵌套 OrderItem）
