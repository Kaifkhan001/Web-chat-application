export type ConnectionId = string;
export type UserId = string;
export type GroupId = string;
export type ClientToServer = {
    type: "join_group";
    groupId: GroupId;
} | {
    type: "leave_group";
    groupId: GroupId;
} | {
    type: "group_message";
    groupId: GroupId;
    text: string;
} | {
    type: "dm";
    toUserId: UserId;
    text: string;
} | {
    type: "whoami";
} | {
    type: "list_groups";
};
export type ServerToClient = {
    type: "hello";
    connectionId: ConnectionId;
    userId: UserId;
} | {
    type: "joined_group";
    groupId: GroupId;
} | {
    type: "left_group";
    groupId: GroupId;
} | {
    type: "group_message";
    groupId: GroupId;
    fromUserId: UserId;
    text: string;
    ts: number;
} | {
    type: "dm";
    fromUserId: UserId;
    text: string;
    ts: number;
} | {
    type: "groups";
    groups: GroupId[];
} | {
    type: "error";
    code: string;
    message: string;
};
export type Json = Record<string, unknown>;
//# sourceMappingURL=type.d.ts.map