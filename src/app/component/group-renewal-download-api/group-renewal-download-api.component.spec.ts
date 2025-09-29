import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupRenewalDownloadApiComponent } from './group-renewal-download-api.component';

describe('GroupRenewalDownloadApiComponent', () => {
  let component: GroupRenewalDownloadApiComponent;
  let fixture: ComponentFixture<GroupRenewalDownloadApiComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GroupRenewalDownloadApiComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupRenewalDownloadApiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
