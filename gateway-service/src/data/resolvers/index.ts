import customScalars from './custom-scalars';
import Mutation from './mutations';
import Query from './queries';
import subQueries from './subQueries';
const resolvers = {
  ...customScalars,
  Mutation,
  Query,
  ...subQueries,
};

export default resolvers;
