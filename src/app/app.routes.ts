import { Routes } from '@angular/router';

import { UploadBooks } from './pages/upload-books/upload-books';
import { ExportEbay } from './pages/export-ebay/export-ebay';
import { ProcessingStatus } from './pages/processing-status/processing-status';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'upload',
    pathMatch: 'full',
  },
  {
    path: 'upload',
    component: UploadBooks,
    title: 'Upload Books',
  },
  {
    path: 'status',
    component: ProcessingStatus,
    title: 'Processing Status',
  },
  {
    path: 'export',
    component: ExportEbay,
    title: 'Export eBay CSV',
  },
  {
    path: '**',
    redirectTo: 'upload',
  },
];
