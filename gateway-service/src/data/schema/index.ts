import { types as GlobalEnum } from './enum';
import { interfaces as GlobalInterfaces } from './interfaces';
import { types as UserTypes, queries as UserQueries, mutations as UserMutations } from './user/user.schema';


export const types = `#graphql
  scalar Date
  scalar JSON
  directive @auth(roles: [ROLE]) on OBJECT | FIELD_DEFINITION
  directive @auth_login on OBJECT | FIELD_DEFINITION

  ${GlobalEnum}
  ${GlobalInterfaces}
  ${UserTypes}

  type Response implements IResponse {
    success: Boolean!
    message: String!
  }

 
`;

export const queries = `#graphql
  type Query {
   ${UserQueries}
  }
`;

export const mutations = `#graphql
  type Mutation {
   ${UserMutations}
  }
`;

const typeDefs = `#graphql
  ${types}
  ${queries}
  ${mutations}
`;

export default typeDefs;
