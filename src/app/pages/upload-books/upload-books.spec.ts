import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadBooks } from './upload-books';

describe('UploadBooks', () => {
  let component: UploadBooks;
  let fixture: ComponentFixture<UploadBooks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadBooks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadBooks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
