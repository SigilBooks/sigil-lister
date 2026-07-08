# Sigil Books Upload Console

A lightweight Angular administration tool for the Sigil Books inventory pipeline.

The console uploads book photo folders, triggers AWS processing, imports AI-generated metadata into inventory, and exports eBay draft CSV files.

This project is the first working operational console and is intended to migrate into the larger Sigil Books Nx workspace.

---

## Architecture

```text
Angular Upload Console
        |
        v
AWS API Gateway
        |
        v
SigilUploadApi Lambda
        |
        +-- Create S3 presigned upload URLs
        +-- Create READY.json triggers
        +-- Check processing status
        +-- Trigger eBay CSV exports

Browser Upload
        |
        v
sigil-temp-product-photos
        |
        v
PhotoNamingProcess Lambda
        |
        v
sigil-product-photos/processed/books
        |
        v
SigilManifestImporter Lambda
        |
        v
DynamoDB SigilInventory
        |
        v
SigilEbayCsvExporter Lambda
        |
        v
exports/ebay/*.csv
```

## Frontend

- Angular standalone components
- Angular signals
- HttpClient
- Future target: Nx monorepo application

## Pages

### /upload

Uploads book folders.

Flow:

1. Select folder.
2. Request S3 upload URLs.
3. Browser uploads images.
4. Create READY.json.
5. AWS processor/importer runs.

### /export

Creates and downloads eBay Seller Hub draft CSV files.

Current behavior:
- Exports all inventory.

Future:
- Export batches.
- Track eBay/Whatnot listing states.

## Environment

src/environments/environment.ts

```typescript
export const environment = {
  production: false,
  sigilApiUrl: 'https://eh7prasy90.execute-api.us-east-1.amazonaws.com'
};
```

# Backend

## SigilUploadApi

Runtime: python3.13

Handler:

sigil_upload_api.lambda_handler

## Endpoints

POST /upload/presign

POST /books/{batchName}/ready

GET /jobs/{batchName}/status

POST /exports/ebay

GET /exports/ebay/latest

# AWS Resources

Upload bucket:

sigil-temp-product-photos

Upload prefix:

incoming/book-batches/

Processed bucket:

sigil-product-photos

Processed prefix:

processed/books/

Export prefix:

exports/ebay/

DynamoDB:

SigilInventory

# CloudShell Commands

Check processed books:

```bash
aws s3 ls s3://sigil-product-photos/processed/books/
```

Check processor logs:

```bash
aws logs tail /aws/lambda/PhotoNamingProcess --since 15m
```

Check importer logs:

```bash
aws logs tail /aws/lambda/SigilManifestImporter --since 15m
```

Check API logs:

```bash
aws logs tail /aws/lambda/SigilUploadApi --since 15m
```

Check exporter logs:

```bash
aws logs tail /aws/lambda/SigilEbayCsvExporter --since 15m
```

Manual export:

```bash
aws lambda invoke \
  --function-name SigilEbayCsvExporter \
  --payload '{}' \
  ebay-export-result.json
```

# Development

Install:

```bash
npm install
```

Run:

```bash
ng serve
```

# Current Workflow

1. Photograph book.
2. Upload folder.
3. Wait for processing.
4. Generate CSV.
5. Download CSV.
6. Upload CSV into eBay Seller Hub drafts.
