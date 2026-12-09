import { Injectable } from '@angular/core';
import { PURCHASE_OrderIntervalProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PURCHASE_OrderIntervalService extends PURCHASE_OrderIntervalProvider {
	componentSearch(query?: any) {
		return this.commonService.connect('GET', 'PURCHASE/OrderInterval/ComponentSearch', query);
	}

	exportComponentItem(query?: any) {
		return this.runAction('GET', 'ExportComponentItem', query);
	}
}