import{test} from '@playwright/test'
import { login } from '../Utilities/sam';
test('E2E', async ({ page }) => {
    await page.goto("https://demowebshop.tricentis.com/");
    
    const loginPage = new login(page);
    await loginPage.login("avinashbecse03@gmail.com", "Tomandjerry@1225"); 
});