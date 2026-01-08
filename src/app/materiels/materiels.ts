import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Materiel } from '../model/materiels.model';
import { Peinture } from '../services/peinture';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/auth';

@Component({
  selector: 'app-materiels',
  imports: [CommonModule,RouterLink],
  templateUrl: './materiels.html',
  styleUrl: './materiels.css'
})
export class Materiels {
  tab_materiel: Materiel[];

luxeStyle = {'color': 'crimson'};
comStyle = {'color': 'blue'};



  constructor(private p : Peinture  ,public au: Auth) { 
    this.tab_materiel = p.listMateriel ();   
  } 
   toString (d : boolean){
    if(d) return 'oui ' ;
    else return 'non';
   }
   suppMateriel (m : Materiel) { 
    let rep=confirm("Etes-vous sûr de vouloir supprimer cette Materiel"+m.type+"("+m.nom+")?"); 
if (rep) {
     this.p.delMaterial(m); 
     console.log(m.nom+" supprimé avec succes") 
}
}

}

