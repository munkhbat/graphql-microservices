import { IDataSources } from "../../../../dataSources";

// User mutations
const userMutations = {
    // sign in
    async sign_in(
        _root: any,
        args: object,
        { dataSources }: { dataSources: IDataSources }
    ): Promise<object> {
        return await dataSources.userApi.create(args);
    },
}

export default userMutations;
