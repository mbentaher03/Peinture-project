import { Component } from '@angular/core';
import { Materiel } from '../model/materiels.model';
import { CommonModule } from '@angular/common';
import { Peinture } from '../services/peinture';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-materiel',
  imports: [CommonModule, FormsModule],
  templateUrl: './search-materiel.html',
  styleUrl: './search-materiel.css'
})
export class SearchMateriel {
   list_materiel: Materiel[] = [];
   critere: string = "nom";
   nomRecherche !: string
   typeRecherche !: string 
   couleurRecherche!: string 
   
   tab_couleurs: string[] = ['Marron', 'Bleu', 'Blanc', 'Pink'];

   constructor(private p: Peinture) { 
      this.list_materiel = p.listMateriel();   
   }
   
   toString(d: boolean): string {
      return (d) ? 'oui' : 'non';
   }
   
   chercherParNom(nom: string) {
      this.list_materiel = this.p.listMateriel(); 
      if (nom.trim()) {
         this.list_materiel = this.list_materiel.filter(m => 
            m.nom.toLowerCase().includes(nom.toLowerCase())
         );
      }
   }
   
   chercherParType(type: string) {
      this.list_materiel = this.p.listMateriel(); 
      if (type.trim()) {
         this.list_materiel = this.list_materiel.filter(m => 
            m.type.toLowerCase().includes(type.toLowerCase())
         );
      }
   }
   
   chercherParCouleur() {
      this.list_materiel = this.p.listMateriel(); 
      if (this.couleurRecherche !== "") {
         this.list_materiel = this.list_materiel.filter(m => 
            m.couleur === this.couleurRecherche
         );
      }
   }
}