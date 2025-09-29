import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupRenewalLoginComponent } from './group-renewal-login.component';

describe('GroupRenewalLoginComponent', () => {
  let component: GroupRenewalLoginComponent;
  let fixture: ComponentFixture<GroupRenewalLoginComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GroupRenewalLoginComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupRenewalLoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
