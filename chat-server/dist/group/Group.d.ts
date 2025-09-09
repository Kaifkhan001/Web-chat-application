import type { GroupId, UserId } from '../type.js';
import { UserManager } from "../user/userManager.js";
export declare class Group {
    readonly id: GroupId;
    name?: string | undefined;
    private members;
    constructor(id: GroupId, name?: string, initialMembers?: UserId[]);
    addUser(userId: UserId): void;
    removeUser(userId: UserId): void;
    has(userId: UserId): boolean;
    list(): UserId[];
    /** Broadcast to all members (all their sessions), with optional skip. */
    broadcast(userMgr: UserManager, data: unknown, skipUserId?: UserId): void;
}
//# sourceMappingURL=Group.d.ts.map