import { Component } from '@angular/core';
import { Materiel } from '../model/materiels.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Peinture } from '../services/peinture';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
@Component({
  selector: 'app-update-materiels',
  imports: [CommonModule,FormsModule],
  templateUrl: './update-materiels.html',
  styles: ``
})
export class UpdateMateriels {
  mCourante! : Materiel 
  tab_color = ['Marron','Bleu','Blanc','Pink'] 
  tab_origine = ['france' , 'Tunisia' , 'China' , 'Allemagne' ,'Italie'];

  constructor(private a:ActivatedRoute,private r : Router, private p:Peinture) {
    this.mCourante = this.p.viewMaterial(this.a.snapshot.params['id']);

  }
      
  modifMatieriel(){
       this.p.editMaterial(this.mCourante) ; 
       console.log(this.mCourante+"Succès de modification la Materiel ")
       this.r.navigate(['materiels']) 
  }
  

}
