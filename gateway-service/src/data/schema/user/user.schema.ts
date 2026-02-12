export const types = `#graphql
  type User {
    id: String
    firstName: String
    lastName: String
    status: STATUS_ENUM
    createdAt: Date
    updatedAt: Date
  }

  type AuthResponse implements IResponse {
    success: Boolean
    message: String
    user: User
    token: String
    otpCode: String
  }

  type SignUpResponse implements IResponse {
    success: Boolean
    message: String
    user_id: String
    otpCode: String
  }

  type UserResponse implements IResponse {
    success: Boolean
    message: String
    user: User
  }

  type UsersResponse implements IResponse {
    success: Boolean
    message: String
    users: [User]
    count: Int
  }
`;

export const queries = `#graphql
  get_user(id: String!): UserResponse! @auth_login
`;

export const mutations = `#graphql
  sign_in(phoneNumber:String!, password:String!, confirmPassword:String!, firstName:String!, lastName:String!, version:String, pushToken:String): SignUpResponse!
`;
