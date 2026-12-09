import { Injectable } from '@angular/core';
import { PURCHASE_QuotationProvider } from 'src/app/services/static/services.service';
@Injectable({ providedIn: 'root' })
export class PURCHASE_QuotationService extends PURCHASE_QuotationProvider {
	copyCopyToPurchaseOrder(item, modalComponent, modalController) {
		return new Promise(async (resolve, reject) => {
			const modal = await modalController.create({ component: modalComponent, componentProps: { _item: item }, cssClass: 'modal90' });
			await modal.present();
			const { data } = await modal.onWillDismiss();
			if (data) {
				resolve(data);
			} else {
				resolve(null);
			}
		});
	}
	async updatePriceList(ids, modalComponent, modalController, env) {
		const modal = await modalController.create({
			component: modalComponent,
			componentProps: { ids: ids },
			cssClass: 'modal90',
		});
		await modal.present();
		const { data } = await modal.onWillDismiss();
		if (data) env.showMessage('Updated price success', 'success');
	}

	async updateItemPlanningData(ids, modalComponent, modalController, env) {
		const modal = await modalController.create({
			component: modalComponent,
			componentProps: { ids: ids },
			cssClass: 'modal90',
		});
		await modal.present();
		const { data } = await modal.onWillDismiss();
		if (data) env.showMessage('Updated item planning data success', 'success');
	}

	getPriceListForVendor(ids: any) {
		return this.runAction('POST', 'GetPriceListForVendor', ids);
	}

	getQuotationLines(ids: any) {
		return this.runAction('POST', 'GetQuotaionLines', ids);
	}

	confirm(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'Confirm/', postDTO);
	}

	open(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'Open/', postDTO);
	}

	addAllProductFromVendor(postDTO: any) {
		return this.runAction('POST', 'AddAllProductFromVendor', postDTO);
	}

	itemSearch(query?: any) {
		return this.commonService.connect('GET', 'PURCHASE/Quotation/ItemSearch/', query);
	}

	itemPrices(body: { Lines: any[] }) {
		return this.runAction('POST', 'ItemPrices', body);
	}

	copyToPO(id: number, postDATA: any) {
		return this.runAction('POST', 'CopyToPO/' + id, postDATA);
	}

	applyPriceListVersion(postDATA: any) {
		return this.runAction('POST', 'ApplyPriceListVerson', postDATA);
	}

	updateMinimumOrderQty(ids: number[]) {
		return this.runAction('POST', 'UpdateMinimumOrderQty', ids);
	}

	importDetailFile(id: string | number, fileToUpload: File) {
		const formData = new FormData();
		formData.append('fileKey', fileToUpload, fileToUpload.name);
		return this.commonService.connect('UPLOAD', 'PURCHASE/Quotation/ImportDetailFile/' + id, formData).toPromise();
	}

	importDetail(fileToUpload: File, id: string | number) {
		return this.importDetailFile(id, fileToUpload);
	}
}
