create table users (
  id uuid primary key default gen_random_uuid(),
  name text,
  role text
);

create table products (
  id uuid primary key default gen_random_uuid(),
  name text,
  price float
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id)
);

create table order_products (
  order_id uuid references orders(id),
  product_id uuid references products(id),
  primary key (order_id, product_id)
);