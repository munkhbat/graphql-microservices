import dotenv from 'dotenv';
import { Request } from 'express';
import { GraphQLError } from 'graphql';
import i18n from 'i18n';
import jwt from 'jsonwebtoken';
import TokenController from '../controllers/token.controller';
import UserController from '../controllers/user.controller';
import {
  HTTP_STATUS,
  HTTP_STATUS_CODES,
  IContextUser,
} from '../utils/interfaces/common';

dotenv.config();

const { JWT_SALT } = process.env;

export const authTokenMiddleware = async (
  req: Request
): Promise<IContextUser | null> => {
  try {
    const { headers } = req;
    let token: string | null = headers.authorization
      ? headers.authorization.trim()
      : null;
    if (token && JWT_SALT) {
      const jwt_payload: any = jwt.verify(token, JWT_SALT);
      const { id } = jwt_payload;
      const tokendb = await TokenController.userTokenCheck(id);
      if (!tokendb) {
        const message = 'reason';
        throw new Error(
          JSON.stringify({
            type: HTTP_STATUS.UNAUTHORIZED,
            message,
          })
        );
      }
      if (tokendb && tokendb.token !== token)
        throw new Error(
          JSON.stringify({
            type: HTTP_STATUS.UNAUTHORIZED,
            message: i18n.__('error.another_login'),
          })
        );
      return await UserController.userIdCheck(id);
    }
    return null;
  } catch (err: any) {
    try {
      const jsonData = JSON.parse(err.message);
      if (jsonData.type === HTTP_STATUS.UNAUTHORIZED) {
        throw new Error(jsonData.message);
      }
      return null;
    } catch (err) {
      throw new GraphQLError(`${HTTP_STATUS.UNAUTHORIZED}: ${err.message}`, {
        extensions: {
          code: HTTP_STATUS.UNAUTHORIZED,
          http: {
            status: HTTP_STATUS_CODES.UNAUTHORIZED,
          },
        },
      });
    }
  }
};

export const localeMiddleware = async (req: Request): Promise<string> => {
  try {
    const { headers } = req;
    const lang: string = headers.lang ? headers.lang.toString().trim() : 'mn';
    i18n.setLocale(lang);
    return lang;
  } catch (err: any) {
    return 'mn';
  }
};
