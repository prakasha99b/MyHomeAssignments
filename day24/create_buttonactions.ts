//Importing the Parent class to call parent class method
import { ElementActions } from "./create_elementactions";

//creating class for clicking Button 
class ButtonActions extends ElementActions{

    click(){
        // console.log("Button is clicked");
        super.click();
    }
}
let buttonactobj=new ButtonActions();
buttonactobj.click();