class LoginPage {

    constructor(page){
        this.page = page;
    

    this.username = page.locator('input[name="email"]');
    this.password = page.locator('input[name="pass"]');
    this.loginButton = page.getByRole('button', {name: 'Log in'});

}

async open(){
await this.page.goto('https://www.facebook.com/');
}


async enterEmail(email){
await this.username.fill(email);
}

async enterPassword(password){
await this.password.fill(password);
}

async clickLogin(){
    await this.loginButton.click();
}


async getFieldValue(locator){
    return await locator.inputValue();
}

async clearValue(locator){
await locator.fill('');
}

// callable method
async loginFuctioanlity(email, password){
await this.enterEmail(email);
const user = await this.getFieldValue(this.username);
console.log(user);
await this.enterPassword(password);
const pass = await this.getFieldValue(this.password);
console.log(pass);
await this.clickLogin();

await this.clearValue(this.username);
await this.clearValue(this.password);

}

}

module.exports = LoginPage;