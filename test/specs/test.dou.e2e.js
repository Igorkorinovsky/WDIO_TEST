import MainPage from "./../pages/main.page.js"

describe("Webdriverio main page", () => {

        it("should show addValue command", async () => {
         await browser.url('https://dou.ua');
         await browser.pause(3000);

         await MainPage.clickOnSalaryBtn();
         await browser.pause(3000);

         await MainPage.isKvartilTextVisible();
         await browser.pause(2000);

         await MainPage.clickJobBtn();
         await browser.pause(2000);

         await MainPage.isSearchBtnVisible();
         await browser.pause(2000);

         await MainPage.clickSearchBtn();
         await browser.pause(2000);

         await MainPage.isContainTextVisible();
         await browser.pause(2000);

         expect(MainPage.searchBtn).toBeClickable();
         expect(MainPage.containText).toHaveValue('Швидкий перехід');
        })
})