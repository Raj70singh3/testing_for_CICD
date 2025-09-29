import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SharedAlertModelComponent } from './shared-alert-model.component';

describe('SharedAlertModelComponent', () => {
  let component: SharedAlertModelComponent;
  let fixture: ComponentFixture<SharedAlertModelComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SharedAlertModelComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SharedAlertModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
