import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulaire-livraison',
  imports: [ReactiveFormsModule],
  templateUrl: './formulaire-livraison.html',
})
export class FormulaireLivraison {
  protected readonly formulaire = new FormGroup({
    nom: new FormControl(''),
    email: new FormControl(''),
    // TODO étape 1 : adresse imbriquée (rue, codePostal, ville)
  });
}
