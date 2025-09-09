import { UserManager } from "../user/userManager.js";
export class Group {
    id;
    name;
    members = new Set();
    constructor(id, name, initialMembers = []) {
        this.id = id;
        this.name = name;
        initialMembers.forEach(u => this.members.add(u));
    }
    addUser(userId) { this.members.add(userId); }
    removeUser(userId) { this.members.delete(userId); }
    has(userId) { return this.members.has(userId); }
    list() { return [...this.members]; }
    /** Broadcast to all members (all their sessions), with optional skip. */
    broadcast(userMgr, data, skipUserId) {
        for (const uid of this.members) {
            if (skipUserId && uid === skipUserId)
                continue;
            userMgr.sendToUser(uid, data);
        }
    }
}
//# sourceMappingURL=Group.js.map