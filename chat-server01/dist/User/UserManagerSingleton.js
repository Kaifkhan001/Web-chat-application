import { UserManagement } from "./UserManagement.js";
export class singletonMethod {
    static instance;
    constructor() { }
    static getInstance() {
        if (!singletonMethod.instance) {
            singletonMethod.instance = new UserManagement();
        }
        return singletonMethod.instance;
    }
}
//# sourceMappingURL=UserManagerSingleton.js.map