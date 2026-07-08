import { TestBed } from '@angular/core/testing';

import { SigilApi } from './sigil-api';

describe('SigilApi', () => {
  let service: SigilApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SigilApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
