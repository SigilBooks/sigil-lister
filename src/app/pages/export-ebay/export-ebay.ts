import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EbayExport, MarkEbayExportedResult } from '../../models/ebay-export';
import { SigilApi } from '../../services/sigil-api';

@Component({
  selector: 'app-export-ebay',
  imports: [
    CommonModule,
  ],
  templateUrl: './export-ebay.html',
  styleUrl: './export-ebay.scss',
})
export class ExportEbay {
  private readonly sigilApi = inject(SigilApi);

  readonly isBusy = signal(false);
  readonly errorMessage = signal<string | null>(null);
  readonly exportResult = signal<EbayExport | null>(null);
  readonly markResult = signal<MarkEbayExportedResult | null>(null);

  createExport(): void {
    this.isBusy.set(true);
    this.errorMessage.set(null);
    this.exportResult.set(null);
    this.markResult.set(null);

    this.sigilApi.createEbayExport().subscribe({
      next: (result) => {
        this.exportResult.set(result);
        this.isBusy.set(false);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage.set('Export failed. Check API/Lambda logs.');
        this.isBusy.set(false);
      },
    });
  }

  loadLatest(): void {
    this.isBusy.set(true);
    this.errorMessage.set(null);
    this.markResult.set(null);

    this.sigilApi.getLatestEbayExport().subscribe({
      next: (result) => {
        this.exportResult.set(result);
        this.isBusy.set(false);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage.set('No export found yet.');
        this.isBusy.set(false);
      },
    });
  }

  markExported(): void {
    const result = this.exportResult();

    if (!result) {
      return;
    }

    if (!result.inventory_ids?.length) {
      this.errorMessage.set('This export does not include inventory IDs, so it cannot be marked exported.');
      return;
    }

    this.isBusy.set(true);
    this.errorMessage.set(null);

    this.sigilApi.markEbayExported(result).subscribe({
      next: (markResult) => {
        this.markResult.set(markResult);
        this.isBusy.set(false);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage.set('Could not mark export as eBay exported.');
        this.isBusy.set(false);
      },
    });
  }
}
