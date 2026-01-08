import { Component } from '@angular/core';
import { Materiel } from '../model/materiels.model';
import { Peinture } from '../services/peinture';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-materiel',
  imports: [FormsModule],
  templateUrl: './add-materiel.html',
  styleUrl: './add-materiel.css'
})
export class AddMateriel {
  newMateriel : Materiel = new Materiel 
  tab_origine = ['france' , 'Tunisia' , 'China' , 'Allemagne' ,'Italie']


constructor(private p : Peinture , private r:Router ) { }
ajouterMarterial() {
this.p.addMaterial(this.newMateriel);
this.r.navigate(['materiels']) 
}

}
