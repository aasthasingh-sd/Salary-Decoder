//validation for Employer PF
export function validateEmployerPF(erpf, ctc){
     if(!Number.isFinite(erpf)){
        throw new Error("Employer PF Required");
    }
    if(erpf<0){
        throw new Error("Employer PF cannot be negative");
    }
    if(erpf >= ctc){
         throw new Error("Employer PF cannot be equal or exceed ctc");
    }
};
//validation for Employee PF
export function validateEmployeePF(employeePF, grossSalary) {
     if(!Number.isFinite(employeePF) ){
        throw new Error("Employee PF Required");
    }
     if(employeePF<0){
        throw new Error("Employee PF cannot be negative");
    }
    if(employeePF >= grossSalary){
         throw new Error("Employee PF cannot be equal or exceed gross salary");
    }
};
//validation for professional tax
export function validateProfessionalTax(profTax, grossSalary) {
     if(!Number.isFinite(profTax) ){
        throw new Error("Professional Tax Required");
    }
     if(profTax<0){
        throw new Error(" Professional Tax cannot be negative");
    }
    if(profTax >= grossSalary){
         throw new Error("Professional Tax cannot exceed gross salary");
}};
// Validation for CTC
export function validateCTC(ctc){
     if(!Number.isFinite(ctc) ){
        throw new Error("Invalid CTC");
    }
     if(ctc<0){
        throw new Error("CTC cannot be negative");
    }
};
// Validation for Gratuity
export function validateGratuity(gratuity){
    if(!Number.isFinite(gratuity)){
        throw new Error("Invalid Gratuity ");
    }
   if(gratuity<0){
        throw new Error("Gratuity cannot be negative");
    } 
};
//validation for variable pay
export function validateVariablePay(vpay){
    if(!Number.isFinite(vpay)){
        throw new Error("Invalid Variable Pay");
    }
   if(vpay<0){
        throw new Error("Variable Pay cannot be negative");
    } 
};
//validation for salary components
export function validateSalaryComponents(erpf, gratuity, vpay,ctc){
    let result = erpf + gratuity + vpay;
    if(result>ctc){
       throw new Error("Invalid components!!");
    }
};
//validation for total deductions
export function validateTotalDeductions(totalDeductions,grossSalary){
    if(totalDeductions>= grossSalary){
        throw new Error("deductions cannot exceed gross salary");
    }
};