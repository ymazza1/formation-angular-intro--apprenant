import { HttpInterceptorFn } from '@angular/common/http';

export const jetonInterceptor: HttpInterceptorFn = (requete, suivant) => {
  // TODO étape 3 : ajouter l'en-tête Authorization si un jeton existe
  return suivant(requete);
};
