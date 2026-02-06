import { types as GlobalEnum } from './enum';
import { interfaces as GlobalInterfaces } from './interfaces';



export const types = `#graphql
  scalar Date
  scalar JSON
  directive @auth(roles: [ROLE]) on OBJECT | FIELD_DEFINITION
  directive @auth_login on OBJECT | FIELD_DEFINITION

  ${GlobalEnum}
  ${GlobalInterfaces}

  type Response implements IResponse {
    success: Boolean!
    message: String!
  }

 
`;

export const queries = `#graphql
  type Query {
   
  }
`;

export const mutations = `#graphql
  type Mutation {
   
  }
`;

const typeDefs = `#graphql
  ${types}
  ${queries}
  ${mutations}
`;

export default typeDefs;
