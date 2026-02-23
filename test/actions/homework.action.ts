import { HomeworkPage } from "../pageobjects/homework.page";

export class HomeworkActions {
    async waitForAppBtn() {
        await HomeworkPage.appBtn().waitForDisplayed();
    }
    async AppBtn() { // Harus sesuai dengan yang dipanggil di spec
        await HomeworkPage.appBtn().click();
    }
    async AlertDialogsBtn() {
        await HomeworkPage.alertDialogsBtn().click();
    }
    async TextEntryDialogBtn() {
        await HomeworkPage.textEntryDialogBtn().click();
    }
    async fillUserName(name: string) {
        await HomeworkPage.userNameField().setValue(name);
    }
    async fillPassword(pass: string) {
        await HomeworkPage.passwordField().setValue(pass);
    }
    async getUserNameValue() {
        return await HomeworkPage.userNameField().getText();
    }
    async getPasswordValue() {
    return await HomeworkPage.passwordField().getText();
    }
    async clickOkBtn() {
        await HomeworkPage.okBtn().click();
    }
}