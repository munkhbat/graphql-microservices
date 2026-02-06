import { QueryTypes } from 'sequelize';
import { Database } from '../database';

// TokenController
export default class TokenController {
  // Check user token
  static async userTokenCheck(user_id: string): Promise<any> {
    const [tokendb]: any = await Database.query(
      `SELECT token FROM tokens WHERE user_id = $user_id`,
      {
        type: QueryTypes.SELECT,
        raw: true,
        bind: { user_id },
      }
    );

    if (!tokendb) return null;
    return tokendb;
  }
}
