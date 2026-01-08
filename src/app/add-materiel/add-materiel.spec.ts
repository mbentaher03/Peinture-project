import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMateriel } from './add-materiel';

describe('AddMateriel', () => {
  let component: AddMateriel;
  let fixture: ComponentFixture<AddMateriel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMateriel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddMateriel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
