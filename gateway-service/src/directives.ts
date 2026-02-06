import { getDirective, MapperKind, mapSchema } from '@graphql-tools/utils';
import { defaultFieldResolver, GraphQLSchema } from 'graphql';
import i18n from 'i18n';

export function authRoleDirective(
  directiveName: string,
  getUserFn: (userRole: string) => {
    hasRole: (role: string[]) => boolean;
  }
) {
  const typeDirectiveArgumentMaps: Record<string, any> = {};
  return {
    authRoleDirectiveTransformer: (schema: GraphQLSchema) =>
      mapSchema(schema, {
        [MapperKind.TYPE]: (type) => {
          const authDirective = getDirective(schema, type, directiveName)?.[0];
          if (authDirective) {
            typeDirectiveArgumentMaps[type.name] = authDirective;
          }
          return undefined;
        },
        [MapperKind.OBJECT_FIELD]: (fieldConfig, _fieldName, typeName) => {
          const authDirective =
            getDirective(schema, fieldConfig, directiveName)?.[0] ??
            typeDirectiveArgumentMaps[typeName];
          if (authDirective) {
            const { roles } = authDirective;
            if (roles) {
              const { resolve = defaultFieldResolver } = fieldConfig;
              fieldConfig.resolve = function (root, args, context, info) {
                try {
                  const user = getUserFn(
                    context.user ? context.user.role : 'GUEST'
                  );
                  if (!user.hasRole(roles)) {
                    throw new Error(i18n.__('error.permission_denied'));
                  }
                  return resolve(root, args, context, info);
                } catch (err: any) {
                  return { success: false, message: err.message };
                }
              };
              return fieldConfig;
            }
          }
        },
      }),
  };
}

export function getUser(userRole: string) {
  return {
    hasRole: (role: string[]) => {
      return role.includes(userRole);
    },
  };
}

export function authDirective(directiveName: string) {
  const typeDirectiveArgumentMaps: Record<string, any> = {};
  return {
    authDirectiveTransformer: (schema: GraphQLSchema) =>
      mapSchema(schema, {
        [MapperKind.TYPE]: (type) => {
          const authDirective = getDirective(schema, type, directiveName)?.[0];
          if (authDirective) {
            typeDirectiveArgumentMaps[type.name] = authDirective;
          }
          return undefined;
        },
        [MapperKind.OBJECT_FIELD]: (fieldConfig, _fieldName, typeName) => {
          const authDirective =
            getDirective(schema, fieldConfig, directiveName)?.[0] ??
            typeDirectiveArgumentMaps[typeName];
          if (authDirective) {
            const { resolve = defaultFieldResolver } = fieldConfig;
            fieldConfig.resolve = function (root, args, context, info) {
              try {
                if (!context.user)
                  throw new Error(i18n.__('error.do_not_register'));
                return resolve(root, args, context, info);
              } catch (err: any) {
                return { success: false, message: err.message };
              }
            };
            return fieldConfig;
          }
        },
      }),
  };
}
