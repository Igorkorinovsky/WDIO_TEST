import GithubPage from "./../pages/github.main.page.js"

describe("GitHub main page", () => {

      it("create account", async () => {
         await browser.url('https://github.com/');
         await GithubPage.clickOnSignBtn();

         await GithubPage.setEmailInput('qwertyyyydy@gmail.com');
         await GithubPage.setPasswordInput('123Igor222234');

         await GithubPage.setLoginInput('igortest22334');
         await GithubPage.clickDropDown();

         await GithubPage.setOptionUkraine();
         await GithubPage.clickCreateaccountBtn();

         await expect(GithubPage.verifyTitle).toHaveText('Verify your account');
  })
       it('verify link is clickable', async () => {
         await browser.url('https://github.com');
         await GithubPage.githubLink.scrollIntoView();
         await GithubPage.githubLink.waitForDisplayed({timeout: 5000});
         await expect(GithubPage.githubLink).toBeClickable();

         await GithubPage.githubLink.click();    
         await GithubPage.tryNowBtn.click();
          
  });
      it('should click subscribe button and have title', async () => {
         await browser.url('https://github.com');
         await GithubPage.subscribeBtn.scrollIntoView();
         await expect(GithubPage.subscribeBtn).toBeClickable();

         await GithubPage.subscribeBtn.click();
         await expect(browser).toHaveUrl('https://github.com/newsletter');
         await expect(browser).toHaveTitle('Get our developer newsletter · GitHub');
         await GithubPage.setWorkEmailInput('qwerty@gmail.com');
         await GithubPage.dropDownCountry.click();
         

         await GithubPage.selectCountryUkraine();
         await GithubPage.checkBox.click();
         await GithubPage.subscribeButton.click();
         await expect(GithubPage.titleText).toHaveText('Thanks for subscribing');

      })
    
        
       it('should input data into search', async () => {
         await browser.url('https://github.com');
         await browser.keys('/');
         await GithubPage.searchInput.click();
         await GithubPage.setSetData('act');
         await browser.keys('Enter')
         await expect(GithubPage.actLink).toHaveAttribute('href', '/nektos/act');
         


      })

       it('should have apropriate title', async () => {
         await browser.url('https://github.com');
         await GithubPage.link.click();
         await expect(GithubPage.textTitle).toHaveText('Try the Copilot-powered platform');
         await GithubPage.linkAllFeatures.scrollIntoView();
         await GithubPage.linkAllFeatures.click();
         await expect(GithubPage.linkCompareFeatures).toHaveText('Compare features')
         
      })
  
   })
    
      