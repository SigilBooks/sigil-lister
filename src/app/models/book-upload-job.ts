export interface BookUploadJob {
  batchName: string;

  status:
    | 'uploading'
    | 'uploaded'
    | 'processing'
    | 'imported'
    | 'export_ready'
    | 'error';

  uploadedFiles: number;
  processedFiles?: number;

  message?: string;
}
