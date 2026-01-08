import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Compte } from '../model/compte.model';
import { Auth} from '../services/auth';
import { Router} from '@angular/router';


@Component({
  selector: 'app-connect',
  imports: [FormsModule],
  templateUrl: './connect.html',
  styleUrl: './connect.css'
})
export class Connect {
  
  unUser = new Compte() 
  error = false 
  constructor(private a : Auth, private  r: Router) { } 
  logon(){ 
  let permission: boolean = this.a.connect(this.unUser)    // on se connecte avec unUser  
  console.log("Tentative de connexion :" + this.unUser.email); //affiche le nom 
  if (permission) 
    this.r.navigate(['dashboard'])
  else 
   this.error = true  
  } 
  reset() { 
  this.error = false  // on n’a plus d’erreur 
  } 

}
