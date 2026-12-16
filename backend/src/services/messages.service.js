const COLUMNS = 'id, name, restaurant_name, phone, message, is_read, created_at';

export function createMessagesService(pool) {
  return {
    async create({ name, restaurant_name, phone, message }) {
      const { rows } = await pool.query(
        `INSERT INTO contact_messages (name, restaurant_name, phone, message)
         VALUES ($1, $2, $3, $4) RETURNING ${COLUMNS}`,
        [name, restaurant_name, phone, message],
      );
      return rows[0];
    },

    async list({ status = 'all', limit = 50, offset = 0 } = {}) {
      const where = status === 'read' ? 'WHERE is_read = TRUE' : status === 'unread' ? 'WHERE is_read = FALSE' : '';
      const { rows } = await pool.query(
        `SELECT ${COLUMNS} FROM contact_messages ${where}
         ORDER BY created_at DESC, id DESC LIMIT $1 OFFSET $2`,
        [limit, offset],
      );
      return rows;
    },

    async stats() {
      const total = await pool.query('SELECT COUNT(*) AS n FROM contact_messages');
      const unread = await pool.query('SELECT COUNT(*) AS n FROM contact_messages WHERE is_read = FALSE');
      return { total: Number(total.rows[0].n), unread: Number(unread.rows[0].n) };
    },

    async get(id) {
      const { rows } = await pool.query(`SELECT ${COLUMNS} FROM contact_messages WHERE id = $1`, [id]);
      return rows[0] || null;
    },

    async setRead(id, isRead) {
      const { rows } = await pool.query(
        `UPDATE contact_messages SET is_read = $1 WHERE id = $2 RETURNING ${COLUMNS}`,
        [isRead, id],
      );
      return rows[0] || null;
    },

    async remove(id) {
      const { rowCount } = await pool.query('DELETE FROM contact_messages WHERE id = $1', [id]);
      return rowCount > 0;
    },
  };
}
