## 1. Architecture design
```mermaid
graph TD
    A[微信小程序客户端] --> B[前端层 - Uni-app]
    B --> C[Supabase SDK]
    C --> D[Supabase 服务层]
    
    subgraph "前端层"
        B
    end
    
    subgraph "服务层"
        D
    end
```

## 2. Technology Description
- 前端：Uni-app + Vue3 + Vite，适配微信小程序端
- 初始化工具：vite-init
- 后端：Supabase（提供认证、数据库、存储服务）
- 小程序基础：微信小程序原生能力配合Uni-app跨端框架

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| /pages/login/index | 登录页面，企业认证接入 |
| /pages/home/index | 首页，任务概览与快捷入口 |
| /pages/interaction/index | 互动广场，夸赞墙与动态分享 |
| /pages/task/list | 任务列表页，各类任务展示 |
| /pages/mall/index | 积分商城，商品兑换 |
| /pages/profile/index | 个人中心，资产与历史记录 |

## 4. Data model

### 4.1 Data model definition
```mermaid
erDiagram
    USERS ||--o{ TASK_RECORDS : completes
    USERS ||--o{ PRAISES : sends
    USERS ||--o{ ORDERS : places
    TASKS ||--o{ TASK_RECORDS : includes
    PRODUCTS ||--o{ ORDERS : contains

    USERS {
        uuid id PK
        string employee_id
        string name
        string department
        int coins_balance
        int total_coins
        datetime created_at
    }
    
    TASKS {
        uuid id PK
        string title
        string type "training, share, sports"
        int coins_reward
        text description
        boolean is_active
    }
    
    TASK_RECORDS {
        uuid id PK
        uuid user_id FK
        uuid task_id FK
        string status "pending, approved, rejected"
        string proof_url
        datetime completed_at
    }
    
    PRAISES {
        uuid id PK
        uuid from_user_id FK
        uuid to_user_id FK
        string content
        int coins_awarded
        datetime created_at
    }
    
    PRODUCTS {
        uuid id PK
        string name
        string description
        int coin_cost
        int stock
        string image_url
        boolean is_active
    }
    
    ORDERS {
        uuid id PK
        uuid user_id FK
        uuid product_id FK
        string status "pending, shipped, completed"
        datetime created_at
    }
```

### 4.2 Data Definition Language
```sql
-- 创建用户表
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(100),
    coins_balance INTEGER DEFAULT 0,
    total_coins INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建任务表
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    task_type VARCHAR(20) CHECK (task_type IN ('training', 'share', 'sports')),
    coins_reward INTEGER NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建任务记录表
CREATE TABLE task_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    task_id UUID REFERENCES tasks(id),
    status VARCHAR(20) CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
    proof_url VARCHAR(500),
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建夸赞记录表
CREATE TABLE praises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    from_user_id UUID REFERENCES users(id),
    to_user_id UUID REFERENCES users(id),
    content TEXT NOT NULL,
    coins_awarded INTEGER DEFAULT 5,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建商品表
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    description TEXT,
    coin_cost INTEGER NOT NULL,
    stock INTEGER DEFAULT 0,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true
);

-- 创建订单表
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    product_id UUID REFERENCES products(id),
    status VARCHAR(20) CHECK (status IN ('pending', 'shipped', 'completed')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 权限配置
GRANT SELECT ON users TO anon;
GRANT ALL ON users TO authenticated;
GRANT SELECT ON tasks TO anon;
GRANT ALL ON task_records TO authenticated;
GRANT ALL ON praises TO authenticated;
GRANT SELECT ON products TO anon;
GRANT ALL ON orders TO authenticated;

-- 创建索引
CREATE INDEX idx_task_records_user ON task_records(user_id);
CREATE INDEX idx_praises_to_user ON praises(to_user_id);
CREATE INDEX idx_orders_user ON orders(user_id);
```