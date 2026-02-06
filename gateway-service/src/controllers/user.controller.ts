import { QueryTypes } from 'sequelize';
import { Database } from '../database';

// UserController
export default class UserController {
  // Check user id
  static async userIdCheck(id: string): Promise<any> {
    const [userdb]: any = await Database.query(
      `SELECT id, role, company_id FROM users WHERE id = $id`,
      {
        type: QueryTypes.SELECT,
        raw: true,
        bind: { id },
      }
    );

    if (!userdb) return null;
    return userdb;
  }
}
