import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { environment } from '../../environments/environment';
import { EbayExport, MarkEbayExportedResult } from '../models/ebay-export';

export interface PresignUploadRequest {
  batchName: string;
  files: {
    fileName: string;
    contentType: string;
  }[];
}

export interface PresignUploadResponse {
  batchName: string;
  uploads: {
    fileName: string;
    uploadUrl: string;
    s3Key: string;
  }[];
}

@Injectable({
  providedIn: 'root',
})
export class SigilApi {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.sigilApiUrl.replace(/\/$/, '');

  createUploadUrls(request: PresignUploadRequest) {
    return this.http.post<PresignUploadResponse>(
      `${this.apiUrl}/upload/presign`,
      request,
    );
  }

  uploadFile(uploadUrl: string, file: File) {
    return this.http.put(uploadUrl, file, {
      headers: {
        'Content-Type': file.type || 'application/octet-stream',
      },
      responseType: 'text',
    });
  }

  triggerReady(batchName: string) {
    return this.http.post<{ status: string }>(
      `${this.apiUrl}/books/${encodeURIComponent(batchName)}/ready`,
      {},
    );
  }

  getStatus(batchName: string) {
    return this.http.get<any>(
      `${this.apiUrl}/jobs/${encodeURIComponent(batchName)}/status`,
    );
  }

  createEbayExport() {
    return this.http.post<EbayExport>(
      `${this.apiUrl}/exports/ebay`,
      {},
    );
  }

  getLatestEbayExport() {
    return this.http.get<EbayExport>(
      `${this.apiUrl}/exports/ebay/latest`,
    );
  }

  markEbayExported(exportResult: EbayExport) {
    return this.http.post<MarkEbayExportedResult>(
      `${this.apiUrl}/exports/ebay/mark-exported`,
      {
        inventory_ids: exportResult.inventory_ids ?? [],
        export_batch_id: exportResult.export_batch_id ?? '',
        key: exportResult.key,
      },
    );
  }
}
