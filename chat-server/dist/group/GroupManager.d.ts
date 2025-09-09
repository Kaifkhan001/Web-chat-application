import type { GroupId, UserId } from '../type.js';
import { Group } from "./Group.js";
export declare class GroupManager {
    private groups;
    create(name?: string, members?: UserId[], id?: GroupId): Group;
    delete(groupId: GroupId): void;
    get(groupId: GroupId): Group | null;
    ensure(groupId: GroupId): Group;
    addMember(groupId: GroupId, userId: UserId): void;
    removeMember(groupId: GroupId, userId: UserId): void;
}
//# sourceMappingURL=GroupManager.d.ts.map