
import {expect} from '@wdio/globals'



        it("should click on API link", async () => {
            await browser.url('https://webdriver.io');

            const myAPI = await $('=API');
            await myAPI.waitForClickable({ timeout: 5000 });
            await myAPI.click();
            await expect (browser).toHaveUrl('https://webdriver.io/docs/api');


        it("Text Introduction should be displayed", async () => {
            await browser.url('https://webdriver.io');
            const myPage = await $('h1=Introduction');
            await expect(myPage).toBeDisplayed();
        })

        it("link should have attribute ", async () => {
            await browser.url('https://webdriver.io');
            const link = await $('a[href="/docs/api/webdriver"]');
            await expect(link).toHaveAttribute('href', '/docs/api/webdriver');
        })

        it("should click button", async () => {
            await browser.url('https://webdriver.io');
            const button = await $('=Search');
            await button.click();
        })

        it("should add value", async () => {
            await browser.url('https://webdriver.io');
            const input = await $('.DocSearch-Input');
            await input.addValue('all is done');
         })

        it("should click reset button", async () => {
            await browser.url('https://webdriver.io');
            const reset = await $('button[aria-label="Clear the query"]');
            await reset.click();
        })
    })
    
        it("should open API page, click API link and scroll down the page", async () => {
            await browser.url('https://webdriver.io');

            const API = await $('a[href="/docs/api"]');
            await API.waitForClickable({ timeout: 2000 });
            await API.click();
            const linkBlog = await $('a.footer__link-item[href="/blog"]');
            await linkBlog.waitForExist({ timeout: 5000 });
            await linkBlog.scrollIntoView();
           
        it("should displayed Blog link", async () => {
            await browser.url('https://webdriver.io');

            await linkBlog.isDisplayed();
            await browser.pause(2000);
          })

        it("link should be disabled and clickable", async () => {
            await browser.url('https://webdriver.io');
            const link = await $('a.pagination-nav__link pagination-nav__link--next');
            await link.isDisplayed();
            await link.isClickable();
            console.log(await link.isExisting(), await link.isDisplayed(), await link.isClickable());
          })

        it("should click reset button", async () => {
            await browser.url('https://webdriver.io');
            const el = await $('a.pagination-nav__link.pagination-nav__link--next');
            const outer = await el.getHTML();
            console.log('outerHTML:', outer);
           })

        it("should click button", async () => {
            await browser.url('https://webdriver.io');
            const clickButton = await $('a.pagination-nav__link.pagination-nav__link--next');
            await clickButton.click();
            await browser.pause(2000);
           })

        it("should wait until API documentation heading is visible", async () => {
            await browser.url('https://webdriver.io');
            const text = $('h2.anchor anchorWithStickyNavbar__FRP');
            await text.waitUntill();
            })

  });
       


    
