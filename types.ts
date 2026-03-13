export interface Chat {
  contactId: string;
  ownerId: string;
  phone: string;
  customName: string
  lastMessage: string;
  time: string;
  unread: number;
  avatar?: string,
  isOnline?: boolean;
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
}
