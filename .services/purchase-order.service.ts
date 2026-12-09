import { Injectable } from '@angular/core';
import { PURCHASE_OrderProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class PURCHASE_OrderService extends PURCHASE_OrderProvider {
	submitOrders(items: any, env, pageConfig) {
		return new Promise((resolve, reject) => {
			let postDTO = { Ids: [] };
			let length = 0;
			let itemName = '';
			if (Array.isArray(items)) {
				postDTO.Ids = items.map((item: any) => item.Id);
				length = items.length;
			} else {
				postDTO.Ids = [items.Id];
				itemName = items.Name;
			}
			env.actionConfirm('Order', length, items?.Name, pageConfig.pageTitle, () => this.commonService.connect('POST', 'PURCHASE/Order/SubmitOrders/', postDTO).toPromise())
				.then((savedItem: any) => {
					env.publishEvent({ Code: pageConfig.pageName });
					env.showMessage('Purchased ordered', 'success');
					resolve(savedItem);
				})
				.catch((err) => {
					reject(err);
				});
		});
	}

	deleteOrders(items: any, env, pageConfig,action = 'DELETE') {
		return new Promise((resolve, reject) => {
			let postDTO = { Ids: [] };
			let length = 0;
			let itemName = '';
			if (Array.isArray(items)) {
				postDTO.Ids = items.map((item: any) => item.Id);
				length = items.length;
			} else {
				postDTO.Ids = [items.Id];
				itemName = items.Name;
			}
			env.actionConfirm(action, length, items?.Name, pageConfig.pageTitle, () => this.commonService.connect('POST', 'PURCHASE/Order/DeleteOrders/', postDTO).toPromise())
				.then((savedItem: any) => {
					env.publishEvent({ Code: pageConfig.pageName });
					env.showMessage('Purchased deleted', 'success');
					resolve(savedItem);
				})
				.catch((err) => {
					reject(err);
				});
		});
	}

	createInvoice(items: any, env, pageConfig) {
		return new Promise((resolve, reject) => {
			let postDTO = { Ids: [] };
			let length = 0;
			let itemName = '';
			if (Array.isArray(items)) {
				postDTO.Ids = items.map((item: any) => item.Id);
				length = items.length;
			} else {
				postDTO.Ids = [items.Id];
				itemName = items.Name;
			}
			env.actionConfirm('create invoice', length, items?.Name, pageConfig.pageTitle, () =>
				this.commonService.connect('POST', 'PURCHASE/Order/CreateInvoice/', postDTO).toPromise()
			)
				.then((resp: any) => {
					env.publishEvent({ Code: pageConfig.pageName });
					resolve(resp);
				})
				.catch((err) => {
					reject(err);
				});
		});
	}

	copyToReceipt(items: any, env?: any, pageConfig?: any) {
		return new Promise((resolve, reject) => {
			this.commonService
				.connect('POST', 'PURCHASE/Order/CopyToReceipt/', items)
				.toPromise()
				.then((resp: any) => {
					if (env && pageConfig?.pageName) {
						env.publishEvent({ Code: pageConfig.pageName });
					}
					resolve(resp);
				})
				.catch((err) => {
					reject(err);
				});
		});
	}

	purchaseBuyerReport(query?: any) {
		return this.runAction('GET', 'PurchaseBuyerReport/', query);
	}

	purchaseVendorReport(query?: any) {
		return this.runAction('GET', 'PurchaseVendorReport/', query);
	}

	purchaseProductReport(query?: any) {
		return this.runAction('GET', 'PurchaseProductReport/', query);
	}

	apInvoiceReport(query?: any) {
		return this.runAction('GET', 'APInvoiceReport/', query);
	}

	exportPurchaseOutletReport(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'GET',
					url: () => 'PURCHASE/Order/ExportPurchaseOutletReport/',
				},
			},
			query
		);
	}

	exportAPInvoiceReport(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'GET',
					url: () => 'PURCHASE/Order/ExportAPInvoiceReport/',
				},
			},
			query
		);
	}

	importDetailFile(id: string | number, fileToUpload: File) {
		const formData = new FormData();
		formData.append('fileKey', fileToUpload, fileToUpload.name);
		return this.commonService.connect('UPLOAD', 'PURCHASE/Order/ImportDetailFile/' + id, formData).toPromise();
	}

	importDetail(fileToUpload: File, id: string | number) {
		return this.importDetailFile(id, fileToUpload);
	}

	importDetailFromSaleOrders(postData: any) {
		return this.runAction('POST', 'ImportDetailFromSaleOrders/', postData);
	}

	createFromRecommendation(postData: any) {
		return this.runAction('POST', 'CreateFromRecommendation/', postData);
	}

	itemPrices(body: { Lines: any[] }) {
		return this.runAction('POST', 'ItemPrices', body);
	}

	getPaymentHistory(query?: any) {
		return this.runAction('GET', 'GetPaymentHistory/', query);
	}

	getPurchaseOrdersDebt(query?: any) {
		return this.runAction('GET', 'GetPurchaseOrdersDebt/', query);
	}

	postOutgoingPaymentFromSource(body: any) {
		return this.commonService.connect('POST', 'BANK/OutgoingPayment/PostFromSource', body).toPromise();
	}
}
