import { UserManager } from "./userManager.js";

export class UserSingleton {
  private static instance: UserManager; // typed

  private constructor() {} // no return allowed

  static getInstance(): UserManager {
    if (!UserSingleton.instance) {
      UserSingleton.instance = new UserManager();
    }
    return UserSingleton.instance;
  }
}
