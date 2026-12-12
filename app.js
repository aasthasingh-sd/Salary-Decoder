import {calGrossSalary} from "./javascript.js/calculations.js";
import {displaySalaryResult,displayError} from "./javascript.js/ui.js";

const form = document.getElementById("detailsInput");

const getFormData = (forms)=>{
     const formData = new FormData(forms);
     return formData;
};
const prepareSalaryDetails = (obj)=>{
    const data = Object.fromEntries(obj);
    const gratuity = Number(data.gratuity);
    const ctc = Number(data.ctc);
    const employeePF = Number(data.employeePF);
    const employerPF = Number(data.employerPF);
    const standardDeduction = Number(data.standardDeduction);
     const vpay = ()=>{
        if(data.variablePay === ""){
        data.variablePay = undefined;
    }else{
        data.variablePay = Number(data.variablePay);
    }
       return data.variablePay;};
    const variablePay = vpay();
    const pTax= ()=>{
        if(data.professionalTax === ""){
        data.professionalTax = undefined;
    }else{
        data.professionalTax= Number(data.professionalTax); 
    }
    return data.professionalTax;};
     const professionalTax= pTax();
    const details = {
        ctc : ctc,
        gratuity : gratuity,
        employeePF :employeePF,
        employerPF : employerPF,
        standardDeduction :standardDeduction,
        variablePay : variablePay,
        professionalTax : professionalTax
    };
    return details;
};

 form.addEventListener("submit",(event)=>{
    //prevent default 
     event.preventDefault();
    //form validated (bootstrap)
    if (!form.checkValidity()) {
        event.stopPropagation();
        form.classList.add('was-validated');
        return;
      }
    form.classList.add('was-validated');
    //form data extracted
    const getData = getFormData(form);
    //salary details prepared
    const details = prepareSalaryDetails(getData);
    
    try{
        //calculation of salary
        const result = calGrossSalary(details);
        //display of result
        displaySalaryResult(result);
    }
    catch(err){
        //error handled
         displayError(err);
    }
   
});
