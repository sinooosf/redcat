import bcrypt from 'bcryptjs';

// Used to keep login timing similar whether or not the email exists.
const DUMMY_HASH = bcrypt.hashSync('redcat-dummy-password', 10);

export function createAdminsService(pool) {
  return {
    async verify(email, password) {
      const { rows } = await pool.query('SELECT id, email, password_hash FROM admins WHERE email = $1', [email]);
      const admin = rows[0];
      const ok = await bcrypt.compare(password, admin ? admin.password_hash : DUMMY_HASH);
      return admin && ok ? { id: admin.id, email: admin.email } : null;
    },

    async upsert(email, password) {
      const hash = await bcrypt.hash(password, 12);
      const { rows } = await pool.query(
        `INSERT INTO admins (email, password_hash) VALUES ($1, $2)
         ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash
         RETURNING id, email`,
        [email, hash],
      );
      return rows[0];
    },
  };
}
