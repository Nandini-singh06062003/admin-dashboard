const { Pool } = require('pg');
const bcrypt = require('bcryptjs');
require('dotenv').config();

async function run() {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const hash = await bcrypt.hash('123456', 10);

  const org = await pool.query(
    `INSERT INTO organizations (name, slug) VALUES ('Test Org','test-org') ON CONFLICT (slug) DO UPDATE SET name=EXCLUDED.name RETURNING id`
  );
  const orgId = org.rows[0].id;

  const users = [
    ['admin@gmail.com', 'Admin User', 'owner'],
    ['rahul@gmail.com', 'Rahul Sharma', 'admin'],
    ['priya@gmail.com', 'Priya Verma', 'manager'],
    ['amit@gmail.com', 'Amit Patel', 'member'],
  ];

  for (const [email, name, role] of users) {
    const u = await pool.query(
      `INSERT INTO users (email, password_hash, name) VALUES ($1, $2, $3) ON CONFLICT (email) DO UPDATE SET password_hash=EXCLUDED.password_hash, name=EXCLUDED.name RETURNING id`,
      [email, hash, name]
    );
    await pool.query(
      `INSERT INTO memberships (org_id, user_id, role) VALUES ($1, $2, $3) ON CONFLICT (org_id, user_id) DO UPDATE SET role=EXCLUDED.role`,
      [orgId, u.rows[0].id, role]
    );
    console.log('DONE', email, role);
  }
  await pool.end();
}
run();