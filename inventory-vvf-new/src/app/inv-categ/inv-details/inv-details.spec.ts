import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvDetails } from './inv-details';

describe('InvDetails', () => {
  let component: InvDetails;
  let fixture: ComponentFixture<InvDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(InvDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
