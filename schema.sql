CREATE TABLE IF NOT EXISTS orders (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 customer_name TEXT NOT NULL, phone TEXT NOT NULL, city TEXT NOT NULL,
 address TEXT NOT NULL, items_json TEXT NOT NULL, total REAL NOT NULL,
 status TEXT NOT NULL DEFAULT 'Nouvelle',
 created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
