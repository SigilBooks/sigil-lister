export type UploadJobStatus =
  | 'selected'
  | 'uploading'
  | 'uploaded'
  | 'ready_triggered'
  | 'processing'
  | 'imported'
  | 'error';

export interface UploadJob {
  batchName: string;
  files: File[];
  status: UploadJobStatus;
  uploadedCount: number;
  message?: string;
}
