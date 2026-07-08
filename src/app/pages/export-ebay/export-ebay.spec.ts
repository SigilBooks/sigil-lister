import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportEbay } from './export-ebay';

describe('ExportEbay', () => {
  let component: ExportEbay;
  let fixture: ComponentFixture<ExportEbay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExportEbay]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExportEbay);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
