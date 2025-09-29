import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertSwipeComponent } from './alert-swipe.component';

describe('AlertSwipeComponent', () => {
  let component: AlertSwipeComponent;
  let fixture: ComponentFixture<AlertSwipeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AlertSwipeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AlertSwipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
