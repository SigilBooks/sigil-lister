export interface EbayExport {
  status: string;
  bucket: string;
  key: string;
  item_count_exported: number;
  s3_uri: string;
  download_url?: string;
  download_command?: string;
}
