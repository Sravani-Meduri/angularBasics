import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstlevelbasicsComponent } from './firstlevelbasics.component';

describe('FirstlevelbasicsComponent', () => {
  let component: FirstlevelbasicsComponent;
  let fixture: ComponentFixture<FirstlevelbasicsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FirstlevelbasicsComponent]
    });
    fixture = TestBed.createComponent(FirstlevelbasicsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
