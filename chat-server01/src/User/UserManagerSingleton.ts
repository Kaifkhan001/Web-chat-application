import { UserManagement } from "./UserManagement.js";

export class singletonMethod{
    private static instance: UserManagement;
    private constructor(){}

    static getInstance(): UserManagement{
      if(!singletonMethod.instance){
        singletonMethod.instance = new UserManagement();
      }
      return singletonMethod.instance;
    }
}