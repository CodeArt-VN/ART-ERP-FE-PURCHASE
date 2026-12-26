import { IonicStandaloneModule } from '@app/ionic-standalone';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemPlanningDataPage } from './item-planning-data.page';
import { ShareModule } from 'src/app/share.module';

@NgModule({
	imports: [IonicStandaloneModule, CommonModule, ShareModule, RouterModule.forChild([{ path: '', component: ItemPlanningDataPage }])],
	declarations: [ItemPlanningDataPage],
})
export class ItemPlanningDataPageModule {}
