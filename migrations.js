// Database migration scripts
const migrations = {
  v1: 'ALTER TABLE users ADD COLUMN created_at TIMESTAMP',
  v2: 'CREATE TABLE posts (id INT PRIMARY KEY, title VARCHAR(255))'
};
