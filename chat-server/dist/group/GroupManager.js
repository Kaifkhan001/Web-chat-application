import { uuid } from "../utils.js";
import { Group } from "./Group.js";
export class GroupManager {
    groups = new Map();
    create(name, members = [], id = uuid()) {
        if (this.groups.has(id))
            throw new Error("group id already exists");
        const g = new Group(id, name, members);
        this.groups.set(id, g);
        return g;
    }
    delete(groupId) { this.groups.delete(groupId); }
    get(groupId) { return this.groups.get(groupId) ?? null; }
    ensure(groupId) {
        return this.groups.get(groupId) ?? this.create(undefined, [], groupId);
    }
    addMember(groupId, userId) {
        this.ensure(groupId).addUser(userId);
    }
    removeMember(groupId, userId) {
        const g = this.groups.get(groupId);
        if (!g)
            return;
        g.removeUser(userId);
    }
}
//# sourceMappingURL=GroupManager.js.map