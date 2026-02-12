import { IDataSources } from '../../../../dataSources';

// User queries
const userQueries = {
  // detail
  async get_user(
    _root: any,
    args: { id: string },
    { dataSources }: { dataSources: IDataSources }
  ): Promise<object> {
    return await dataSources.userApi.create(args);
  },
};

export default userQueries;
