export interface EbayExport {
  status: string;
  bucket: string;
  key: string;
  manifest_key?: string;
  export_batch_id?: string;
  item_count_exported: number;
  inventory_ids?: string[];
  s3_uri: string;
  download_url?: string;
  download_command?: string;
}

export interface MarkEbayExportedResult {
  status: string;
  updated_count: number;
  failed_count: number;
  updated: string[];
  failed: {
    inventory_id: string;
    error: string;
  }[];
  export_batch_id?: string;
  export_key?: string;
}
