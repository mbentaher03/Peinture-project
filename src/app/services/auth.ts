import { Injectable } from '@angular/core';
import { Compte } from '../model/compte.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  tab_users : Compte[] = [
    {role : 'ADMIN', email :'admin@gmail.com', mot2pass:'azerty', nom:'Administrateur'},
    {role :'AGENT' ,email :'test@gmail.com', mot2pass :'test' , nom:'tester'}
  ]

  userCourant ! : string 
  roleCourant !: string 
  isConnected : boolean = false
  
  constructor(private r: Router){

  }

     connect(c : Compte) : boolean { 
      this.tab_users.forEach((u) => { 
    if(u.email==c.email && u.mot2pass == c.mot2pass){        //vérifier email et mot de passe 
        this.isConnected = true // on est connecté 
        this.userCourant = u.nom // nom du user connecté 
        this.roleCourant = u.role  // rôle du user connecté 
        console.log("Connexion de ",this.userCourant, " - role :", this.roleCourant) 
        localStorage.setItem('user_courant' ,u.nom)   // stocker userCourant dans localStorage 
        localStorage.setItem('is_connected' , JSON.stringify (this.isConnected))// stocker isConnected dans localStorage 
      } 
    }); 
    return this.isConnected  
  } 
 
  disconnect() { 
    this.isConnected = false 
    this.userCourant = ""
    this.roleCourant = "" 
    this.r.navigate(['connect']) // naviguer vers la page de connexion   
      localStorage.removeItem('user_courant')// supprimer userCourant de localStorage 
      localStorage.removeItem('is_connected')// supprimer isConnected de localStorage 
  } 
 
  testerAdmin():boolean{  
    return this.roleCourant == 'ADMIN'   
  } 
 
  calculNbUsers (){ 
    return this.tab_users.length // retourne la taille du tableau tab_users 
  } 


  }
  
