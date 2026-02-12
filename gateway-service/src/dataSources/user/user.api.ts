import { RESTDataSource } from '@apollo/datasource-rest';
import { SERVER_URL } from '../../utils/consts';
export default class UserApi extends RESTDataSource {
    override baseURL = SERVER_URL.USER_SERVICE
    private user: object | null;

    constructor(user: object | null) {
        super()
        this.user = user
    }

    async create(doc: object): Promise<object> {
        return await this.post('/users', {
            body: { doc, user: this.user }
        })
    }
}