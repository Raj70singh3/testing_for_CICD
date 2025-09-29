import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupRenewalLandingComponent } from './group-renewal-landing.component';

describe('GroupRenewalLandingComponent', () => {
  let component: GroupRenewalLandingComponent;
  let fixture: ComponentFixture<GroupRenewalLandingComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GroupRenewalLandingComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupRenewalLandingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
