import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvAssegnazioneTable } from './inv-assegnazione-table';

describe('InvAssegnazioneTable', () => {
  let component: InvAssegnazioneTable;
  let fixture: ComponentFixture<InvAssegnazioneTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvAssegnazioneTable],
    }).compileComponents();

    fixture = TestBed.createComponent(InvAssegnazioneTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
