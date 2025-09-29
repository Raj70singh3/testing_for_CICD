import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupRenewalThankYouComponent } from './group-renewal-thank-you.component';

describe('GroupRenewalThankYouComponent', () => {
  let component: GroupRenewalThankYouComponent;
  let fixture: ComponentFixture<GroupRenewalThankYouComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [GroupRenewalThankYouComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupRenewalThankYouComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
