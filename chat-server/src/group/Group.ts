import type { GroupId, UserId } from '../type.js';
import { UserManager } from "../user/userManager.js";

export class Group {
  readonly id: GroupId;
  name?: string | undefined;
  private members = new Set<UserId>();

  constructor(id: GroupId, name?: string, initialMembers: UserId[] = []) {
    this.id = id;
    this.name = name;
    initialMembers.forEach(u => this.members.add(u));
  }

  addUser(userId: UserId) { this.members.add(userId); }
  removeUser(userId: UserId) { this.members.delete(userId); }
  has(userId: UserId) { return this.members.has(userId); }
  list(): UserId[] { return [...this.members]; }

  /** Broadcast to all members (all their sessions), with optional skip. */
  broadcast(userMgr: UserManager, data: unknown, skipUserId?: UserId) {
    for (const uid of this.members) {
      if (skipUserId && uid === skipUserId) continue;
      userMgr.sendToUser(uid, data);
    }
  }
}
