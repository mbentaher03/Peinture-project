import { Injectable } from '@angular/core';
import { Materiel } from '../model/materiels.model';

@Injectable({
  providedIn: 'root'
})
export class Peinture {
  tab_materiel: Materiel[];

  constructor() {
    this.tab_materiel = [
      { id: 1, nom: 'Pinceau fin', type: 'Pinceau', couleur: 'Marron', origine:'France',prix: 10, stock: true, dateAchat: new Date('2025-04-12') },
      { id: 2, nom: 'Peinture acrylique', type: 'Peinture', couleur: 'Bleu',origine:'Tunisia' , prix: 25, stock: true, dateAchat: new Date('2025-02-05') },
      { id: 3, nom: 'Toile 60x40', type: 'Toile', couleur: 'Blanc',origine:'China' , prix: 40, stock: false, dateAchat: new Date('2025-01-10') },
      { id: 4, nom: 'Palette bois', type: 'Accessoire',origine:'Allemagne' ,  prix: 15, stock: true, dateAchat: new Date('2025-03-21') },
      { id : 5, nom: 'feutres ',couleur: 'Noire',type :'stylo',origine:'Italie' ,prix:7 , stock: false, dateAchat: new Date('2025-10-16')  }
    ];
  }
  listMateriel (){
    return this.tab_materiel ; 
  }
  addMaterial (m : Materiel){
  this.tab_materiel.push(m);
  console.log(m.type + "ajouter avec success");
  }
  delMaterial( m : Materiel){
    let pos=this.tab_materiel.indexOf(m, 0); 
    if(pos !=-1){
      this.tab_materiel.splice(pos , 1)
    }
  }
  viewMaterial (i : number) : Materiel { 
    return this.tab_materiel.find(m => m.id==i)! 
  } 
  editMaterial(m : Materiel){
    this.addMaterial(m);
    this.delMaterial(m);
    this.tab_materiel.sort((a,b) => (a.id < b.id)?-1 : 1) ; 
  }

getNbMateriels(): number {
  return this.tab_materiel.length;
}

getNbTypes(): number {
  const typesUniques = [...new Set(this.tab_materiel.map(m => m.type))];
  return typesUniques.length;
}
getAvgPrice(): number {
  if (this.tab_materiel.length === 0) return 0;
  const total = this.tab_materiel.reduce((sum, m) => sum + m.prix, 0);
  return total / this.tab_materiel.length;
}
} 
