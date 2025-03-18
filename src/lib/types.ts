export interface File {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadDate: string;
  url: string;
}

export type FileWithSelection = File & {
  isSelected?: boolean;
};