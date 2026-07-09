import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin, switchMap } from 'rxjs';

import { SigilApi } from '../../services/sigil-api';
import { UploadJob } from '../../models/upload-job';

@Component({
  selector: 'app-upload-books',
  imports: [
    CommonModule,
  ],
  templateUrl: './upload-books.html',
  styleUrl: './upload-books.scss',
})
export class UploadBooks {
  private readonly sigilApi = inject(SigilApi);

  readonly jobs = signal<UploadJob[]>([]);
  readonly isBusy = signal(false);
  readonly errorMessage = signal<string | null>(null);

  onFolderSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? [])
      .filter((file) => this.isUploadableFile(file));

    if (!files.length) {
      return;
    }

    const grouped = this.groupFilesByFolder(files);

    this.jobs.set(
      Object.entries(grouped).map(([batchName, batchFiles]) => ({
        batchName,
        files: batchFiles,
        status: 'selected',
        uploadedCount: 0,
      })),
    );
  }

  uploadAll(): void {
    const jobs = this.jobs();

    if (!jobs.length) {
      this.errorMessage.set('Select one or more folders first.');
      return;
    }

    this.isBusy.set(true);
    this.errorMessage.set(null);

    const uploads = jobs.map((job) => this.uploadJob(job));

    forkJoin(uploads).subscribe({
      next: () => {
        this.isBusy.set(false);
      },
      error: (error) => {
        console.error(error);
        this.isBusy.set(false);
        this.errorMessage.set('Upload failed. Check console/API logs.');
      },
    });
  }

  private uploadJob(job: UploadJob) {
    this.updateJob(job.batchName, {
      status: 'uploading',
      message: 'Creating upload URLs...',
    });

    return this.sigilApi.createUploadUrls({
      batchName: job.batchName,
      files: job.files.map((file) => ({
        fileName: this.safeFileName(file.name),
        contentType: file.type || 'application/octet-stream',
      })),
    }).pipe(
      switchMap((response) => {
        const fileUploads = response.uploads.map((upload) => {
          const file = job.files.find((candidate) => this.safeFileName(candidate.name) === upload.fileName);

          if (!file) {
            throw new Error(`Missing file for ${upload.fileName}`);
          }

          return this.sigilApi.uploadFile(upload.uploadUrl, file);
        });

        return forkJoin(fileUploads);
      }),
      switchMap(() => {
        this.updateJob(job.batchName, {
          status: 'uploaded',
          uploadedCount: job.files.length,
          message: 'Uploaded. Triggering READY.json...',
        });

        return this.sigilApi.triggerReady(job.batchName);
      }),
      switchMap(() => {
        this.updateJob(job.batchName, {
          status: 'ready_triggered',
          message: 'READY.json created. Processor should run shortly.',
        });

        return this.sigilApi.getStatus(job.batchName);
      }),
    );
  }

  private groupFilesByFolder(files: File[]): Record<string, File[]> {
    return files.reduce<Record<string, File[]>>((groups, file) => {
      const webkitPath = (file as File & { webkitRelativePath?: string }).webkitRelativePath;
      const folder = webkitPath?.split('/')[0] || 'book-upload';

      groups[folder] ??= [];
      groups[folder].push(file);

      return groups;
    }, {});
  }

  private updateJob(batchName: string, patch: Partial<UploadJob>): void {
    this.jobs.update((jobs) =>
      jobs.map((job) =>
        job.batchName === batchName
          ? { ...job, ...patch }
          : job,
      ),
    );
  }

  private safeFileName(fileName: string): string {
    return fileName.replace(/[^\w.\-]+/g, '_');
  }

  private isUploadableFile(file: File): boolean {
    const name = file.name.toLowerCase();

    return (
      name !== '.ds_store' &&
      name !== 'thumbs.db' &&
      !name.startsWith('._')
    );
  }
}
