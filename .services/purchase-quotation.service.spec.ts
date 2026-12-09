import { PURCHASE_QuotationService } from './purchase-quotation.service';

describe('PURCHASE_QuotationService', () => {
	it('confirm uses Confirm action', async () => {
		const svc = Object.create(PURCHASE_QuotationService.prototype) as PURCHASE_QuotationService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve(true));
		await svc.confirm({ Ids: [1] });
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'Confirm/', { Ids: [1] });
	});

	it('itemSearch connects to ItemSearch endpoint', () => {
		const connect = jasmine.createSpy('connect').and.returnValue({ pipe: () => ({}) });
		const svc = Object.create(PURCHASE_QuotationService.prototype) as PURCHASE_QuotationService;
		(svc as any).commonService = { connect };
		svc.itemSearch({ Keyword: 'a' });
		expect(connect).toHaveBeenCalledWith('GET', 'PURCHASE/Quotation/ItemSearch/', { Keyword: 'a' });
	});
});