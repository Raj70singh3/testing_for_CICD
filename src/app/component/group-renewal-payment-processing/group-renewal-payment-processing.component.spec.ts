import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupRenewalPaymentProcessingComponent } from './group-renewal-payment-processing.component';

describe('GroupRenewalPaymentProcessingComponent', () => {
  let component: GroupRenewalPaymentProcessingComponent;
  let fixture: ComponentFixture<GroupRenewalPaymentProcessingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GroupRenewalPaymentProcessingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupRenewalPaymentProcessingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
