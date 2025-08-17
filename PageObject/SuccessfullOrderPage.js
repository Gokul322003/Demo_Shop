class SuccessfulOrder{
    constructor(page){
        this.page = page;
        this.successfulMessage = page.locator(".title")
        this.OrderId=page.locator(".details");
        this.continueShopping = page.locator(".buttons input");



    }

    async VerifySuccessMessage(){
        const SuccessMessage = await this.successfulMessage.innerText();
        console.log(SuccessMessage);

    }

    async VerifyOrderId(){
        const SuccessOrderId = await this.OrderId.innerText();
        console.log(SuccessOrderId)
        await this.continueShopping.click();
        
}
}
export {SuccessfulOrder};