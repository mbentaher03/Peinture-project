import { CanActivateFn } from '@angular/router';
import { Auth } from '../services/auth';
import { Router } from '@angular/router';
import { inject } from '@angular/core';

export const MaterielGuard: CanActivateFn = (route, state) => {
   const a = inject(Auth); 
   const r = inject(Router); 
  if (a.testerAdmin()) // on teste si l’utilisateur est admin 
        return true  // on retourne vrai 
  else  
        r.navigate(['forbidden'])// on navigue vers l’url 'forbidden' 
         return false // on retourne faux 
};
