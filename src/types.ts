export type Theme = 'system' | 'light' | 'dark';

export interface Contact {
  id: string;
  etag: string;
  addressBook: string;
  vcard: string;
  parsed: any;
}
