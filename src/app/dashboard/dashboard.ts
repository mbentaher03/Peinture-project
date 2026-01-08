import { Component } from '@angular/core';
import { Peinture } from '../services/peinture';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styles: ``
})
export class Dashboard {
  nbMateriels: number = 0;
  nbTypes: number = 0;
  moyPrix: number = 0;
  nbUsers: number = 0;

  constructor(private p: Peinture, private au: Auth) {
    this.nbMateriels = this.p.getNbMateriels();
    this.nbTypes = this.p.getNbTypes();
    this.moyPrix = this.p.getAvgPrice();
    this.nbUsers = this.au.calculNbUsers();
  }
}