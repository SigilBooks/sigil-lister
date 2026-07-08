import { TestBed } from '@angular/core/testing';

import { SigilUploadApi } from './sigil-upload-api';

describe('SigilUploadApi', () => {
  let service: SigilUploadApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SigilUploadApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
