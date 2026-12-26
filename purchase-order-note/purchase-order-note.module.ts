import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PurchaseOrderNotePage } from './purchase-order-note.page';
import { ShareModule } from 'src/app/share.module';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, FormsModule, ReactiveFormsModule, ShareModule, RouterModule.forChild([{ path: '', component: PurchaseOrderNotePage }])],
	declarations: [PurchaseOrderNotePage],
})
export class PurchaseOrderNotePageModule {}
