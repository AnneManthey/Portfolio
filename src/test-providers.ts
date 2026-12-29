import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';

/** Providers every component test needs, loaded through `providersFile` in angular.json. */
export default [provideRouter([]), provideTranslateService({ lang: 'de' })];
