import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseListCtl } from '../base-list.component';
import { ServiceLocatorService } from '../service-locator.service';

@Component({
  selector: 'app-drone-delivery-list',
  templateUrl: './drone-delivery-list.component.html'
})
export class DroneDeliveryListComponent extends BaseListCtl {
  constructor(locator: ServiceLocatorService, route: ActivatedRoute) {
    super(locator.endpoints.DRONEDELIVERY, locator, route);
  }
}