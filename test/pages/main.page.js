class MainPage {


  get salaryBtn() { return $('a[href="https://jobs.dou.ua/salaries/"]');}
  get kvartilText() { return $('h4.dws-block-header')}
  get jobBtn() { return $('a[href="https://jobs.dou.ua/"]')}
  get searchBtn() { return $('.btn-search')}
  get containText() { return $('.example')}

  async clickOnSalaryBtn() {
    await this.salaryBtn.click();
  }
  async isKvartilTextVisible() {
    await this.kvartilText.isDisplayed();
  }
  async clickJobBtn() {
    await this.jobBtn.click();
  }
  async isSearchBtnVisible() {
    await this.searchBtn.isDisplayed()
  }
  async clickSearchBtn() {
    await this.searchBtn.click()
  }
  async isContainTextVisible() {
    await this.containText.isDisplayed();
  }

}

export default new MainPage();
