import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupRenewDropoutComponent } from './group-renew-dropout.component';

describe('GroupRenewDropoutComponent', () => {
  let component: GroupRenewDropoutComponent;
  let fixture: ComponentFixture<GroupRenewDropoutComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GroupRenewDropoutComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupRenewDropoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
