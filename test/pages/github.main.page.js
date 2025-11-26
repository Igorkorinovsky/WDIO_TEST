class GithubPage {


  get signBtn() { return $('a[href="/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F&source=header-home"]') }
  get email() { return $('#email')}
  get password() { return $('#password')}
  get login() { return $('#login')}
  get dropDown() { return $('button[aria-labelledby="country-dropdown-label"]')}
  get filterInput() { return $('input[name="filter"]'); }
  get optionUkraine() { return $('//span[normalize-space()="Ukraine"]')}
  get createaccountBtn() { return $('.signup-form-fields__button')}
  get verifyTitle() { return $('=Verify your account')}
  get githubLink() { return $('a[href="/github-copilot/pro"]')}
  get tryNowBtn() { return $('.Button--primary.Button--large.Button--fullWidth.mt-3')}
  get subscribeBtn() { return $('a[href="https://github.com/newsletter"]')}
  get workEmailInput() { return $('#form-field-emailAddress')}
  get dropDownCountry() { return $('#form-field-country')}
  get checkBox() { return $('.Primer_Brand__Checkbox-module__Checkbox-checkmark___atiwt')}
  get subscribeButton() { return $('.Primer_Brand__Button-module__Button___lDruK.Primer_Brand__Button-module__Button--primary___xIC7G.Primer_Brand__Button-module__Button--size-medium___EyCyw')}
  get titleText() { return $('=Thanks for subscribing')}
  get searchInput() { return $('#query-builder-test')}
  get setData() { return $('#query-builder-test')}
  get actLink() { return $('a[href="/nektos/act"]'); }
  get link() { return $('a[href="https://github.com/pricing"]')}
  get textTitle() { return $('=Try the Copilot-powered platform')}
  get linkAllFeatures() { return $('a[href="#compare-features"]')}
  get linkCompareFeatures() { return $('=Compare features') }


  async clickOnSignBtn() {
    await this.signBtn.click()
  }
  async setEmailInput(value) {
    await this.email.setValue(value)
  }
  async setPasswordInput(value) {
    await this.password.setValue(value)
  }
  async setLoginInput(value) {
    await this.login.setValue(value)
  }
  async clickDropDown() {
    await this.dropDown.click()
  }
   async setOptionUkraine(value) {
    await this.filterInput.waitForDisplayed();
    await this.filterInput.setValue("Ukraine");
    await browser.pause(5000);       
    await browser.keys("Enter");
  }

  async clickCreateaccountBtn() {
    await this.createaccountBtn.click();
  }
  
  async setWorkEmailInput(value) {
    await this.workEmailInput.setValue(value)
  }
  async selectCountryUkraine() {
    await this.dropDownCountry.waitForDisplayed();
    await this.dropDownCountry.selectByVisibleText('Ukraine');
  }
  async clickSubscribeButton() {
    await this.subscribeButton.click();
  }
  async clickSearchInput() {
    await this.searchInput.click();
  }
  async setSetData(value) {
    await this.setData.setValue(value);
  }
  async verifyActLink() {
    await expect(this.actLink).toHaveAttributeContaining('href', 'act');
  }
  async clickLink() {
    await this.link.click();
  }
  
}

 export default new GithubPage()

