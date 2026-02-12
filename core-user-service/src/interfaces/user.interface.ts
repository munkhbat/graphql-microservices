export interface IUser {
    id: string;
    firstName: string;
    lastName: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface IUserSignUp {
    email: string
    password: string
    confirmPassword: string
    firstName: string
    lastName: string
}