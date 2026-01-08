import { Routes } from '@angular/router';
import { Materiels } from  './materiels/materiels';
import { AddMateriel } from './add-materiel/add-materiel';
import { UpdateMateriels } from './update-materiels/update-materiels';
import { SearchMateriel } from './search-materiel/search-materiel';
import { Connect } from './connect/connect';
import { Forbidden } from './forbidden/forbidden';
import { MaterielGuard } from './guard/materiels-guard'; 
import { Dashboard } from './dashboard/dashboard';
export const routes: Routes = [
     { path: "materiels", title: "Liste du matériel", component: Materiels },
     { path: "add-materiel", title: "Ajout d’un matériel", component: AddMateriel,canActivate: [MaterielGuard]},
     { path: '', pathMatch: 'full', redirectTo: 'connect' },
     {path :"updateMateriels/:id", title :"Modification d'un Materiel" , component:UpdateMateriels},
     {path :"search-materiel", title :"rechercher de Materiel" , component:SearchMateriel},
     {path:"connect" , title:"Connexion" ,component:Connect },
     {path:"forbidden" , title :"Forbidden" , component:Forbidden},
     {path :'dashboard',title:"Dashboard",component:Dashboard}

];
