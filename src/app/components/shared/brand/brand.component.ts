import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

/** The logo and app name, linking to the home page. Used on navy backgrounds. */
@Component({
    selector: 'app-brand',
    imports: [RouterLink],
    templateUrl: './brand.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class BrandComponent {

}
