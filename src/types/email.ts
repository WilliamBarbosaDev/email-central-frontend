export interface Email {
  id: string | number;
  sender: string;
  subject: string;
  date: string;
  read: boolean;
  content?: string;
  avatar?: string;
}

export interface RawEmail {
  uid: number;
  from: string;
  subject: string;
  date: string;
  read: boolean;
  body?: string;
}
