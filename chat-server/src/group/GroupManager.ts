import type { GroupId, UserId } from '../type.js';
import { uuid } from "../utils.js";
import { Group } from "./Group.js";

export class GroupManager {
  private groups = new Map<GroupId, Group>();

  create(name?: string, members: UserId[] = [], id: GroupId = uuid()) {
    if (this.groups.has(id)) throw new Error("group id already exists");
    const g = new Group(id, name, members);
    this.groups.set(id, g);
    return g;
  }

  delete(groupId: GroupId) { this.groups.delete(groupId); }

  get(groupId: GroupId) { return this.groups.get(groupId) ?? null; }

  ensure(groupId: GroupId) {
    return this.groups.get(groupId) ?? this.create(undefined, [], groupId);
  }

  addMember(groupId: GroupId, userId: UserId) {
    this.ensure(groupId).addUser(userId);
  }

  removeMember(groupId: GroupId, userId: UserId) {
    const g = this.groups.get(groupId); if (!g) return;
    g.removeUser(userId);
  }
}
