import { HomeworkActions} from "../actions/homework.action";

const homeworkAction = new HomeworkActions();

describe("homework sesi-14", async () => {
    it("test App > Alert Dialogs > Text Entry Dialog", async () => {
        await homeworkAction.waitForAppBtn();
        await homeworkAction.AppBtn(); 
        await homeworkAction.AlertDialogsBtn();
        await homeworkAction.TextEntryDialogBtn();

        await homeworkAction.fillUserName("malik");
        await homeworkAction.fillPassword("malik123");


const actualPass = await homeworkAction.getPasswordValue();
const isCorrect = actualPass === "malik123" || actualPass.includes("•");
    expect(isCorrect).toBe(true);


        await homeworkAction.clickOkBtn();

    });
});