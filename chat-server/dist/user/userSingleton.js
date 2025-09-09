import { UserManager } from "./userManager.js";
export class UserSingleton {
    static instance; // typed
    constructor() { } // no return allowed
    static getInstance() {
        if (!UserSingleton.instance) {
            UserSingleton.instance = new UserManager();
        }
        return UserSingleton.instance;
    }
}
//# sourceMappingURL=userSingleton.js.map