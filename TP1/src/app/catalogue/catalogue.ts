import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { PRODUITS } from './catalogue.data';

@Component({
  selector: 'app-catalogue',
  imports: [CurrencyPipe],
  templateUrl: './catalogue.html',
})
export class Catalogue {
  protected readonly produits = PRODUITS;
}
