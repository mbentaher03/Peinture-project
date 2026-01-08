import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { materielsGuard } from './materiels-guard';

describe('materielsGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => materielsGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
