// user service

import UserApi from "./user/user.api";


// Context data sources
export const contextDataSources = async (
    ctx: object | null,
): Promise<object> => {
    return {
        // user service
        userApi: new UserApi(ctx),
    };
};

export interface IDataSources {
    // user service
    userApi: UserApi;

}
