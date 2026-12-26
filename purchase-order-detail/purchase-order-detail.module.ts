import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicStandaloneModule } from '@app/ionic-standalone';
import { ShareModule } from 'src/app/share.module';
import { PurchaseOrderDetailPage } from './purchase-order-detail.page';
import { SaleOrderPickerModalPage } from '../sale-order-picker-modal/sale-order-picker-modal.page';
import { CopyFromPurchaseOrderToReceiptModalPage } from '../copy-from-purchase-order-to-receipt-modal/copy-from-purchase-order-to-receipt-modal.page';
import { PurchaseOrderItemsComponentPageModule } from './purchase-order-items/purchase-order-items.component.module';

const routes: Routes = [
	{
		path: '',
		component: PurchaseOrderDetailPage,
	},
];

@NgModule({
	imports: [CommonModule, FormsModule, IonicStandaloneModule, ReactiveFormsModule, PurchaseOrderItemsComponentPageModule, ShareModule, RouterModule.forChild(routes)],
	declarations: [PurchaseOrderDetailPage, SaleOrderPickerModalPage, CopyFromPurchaseOrderToReceiptModalPage],
})
export class PurchaseOrderDetailPageModule {}
