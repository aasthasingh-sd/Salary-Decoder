import {validateEmployerPF,validateEmployeePF,validateProfessionalTax,validateCTC} from "./validations.js";
import {validateSalaryComponents,validateTotalDeductions,validateVariablePay,validateGratuity} from "./validations.js";
//calculation of monthly gross
function calMonthlyGross(gross){
    return gross / 12;
};
function roundSalary(amount){
    const res = Math.round((amount + Number.EPSILON) * 100) / 100;
    return res;
};
//calculation total deductions
function calTotalDeductions(employeePF, professionalTax, incomeTax) {
    const result = employeePF + professionalTax + incomeTax;
    return result;
};
//calculation take home salary
function calTakeHomeSalary(grossSalary, totalDeductions) {
    const result = grossSalary - totalDeductions;
    return result;
};
//calculation of monthly take home salary
function calMonthlyTakeHomeSalary(takeHomeSalary) {
    const result = takeHomeSalary/12;
    return result;
};
const taxSlabs = [
    { limit: 400000, rate: 0 },
    { limit: 800000, rate: 0.05 },
    { limit: 1200000, rate: 0.10 },
    { limit: Infinity, rate: 0.15 }
];
//calculation of slab wise tax
function calSlabWiseTax(taxableIncome, taxSlabs) {
    let tax = 0
    let previousLimit = 0;
    for (const slab of taxSlabs) {
    const taxableAmount = Math.min(taxableIncome, slab.limit) - previousLimit;
    if(taxableAmount<=0){
        break;
    }
    tax += taxableAmount*slab.rate;
    previousLimit = slab.limit;
    }
    return tax;
};
//calculation of taxable income
function calTaxableIncome(grossSalary,stdDeduction){
    if(!Number.isFinite(grossSalary) || !Number.isFinite(stdDeduction)){
        throw new Error("Enter valid components!");
    }
    if(grossSalary<0 || stdDeduction<0){
        throw new Error("Provided components can't be negative");
    }
    if(stdDeduction>grossSalary){
        throw new Error("Standard Deduction can't exceed gross salary");
    }
    let result = grossSalary-stdDeduction;
    return result;
};
// Calculation of Gross salary
export function calGrossSalary(details){
    validateCTC(details.ctc);
    validateGratuity(details.gratuity);
    validateEmployerPF(details.employerPF,details.ctc);
    const variablePay = details.variablePay ?? 0;
    validateVariablePay(variablePay);
    validateSalaryComponents(details.employerPF,details.gratuity,variablePay,details.ctc);
    const gross = details.ctc-details.employerPF-variablePay-details.gratuity;
    validateEmployeePF(details.employeePF,gross);
    const professionalTax = details.professionalTax ?? 0;
    validateProfessionalTax(professionalTax,gross);
    const taxableIncome = calTaxableIncome(gross,details.standardDeduction);
    const slabWiseTax = calSlabWiseTax(taxableIncome,taxSlabs);
    const totalDeductions = calTotalDeductions(details.employeePF,professionalTax,slabWiseTax);
    validateTotalDeductions(totalDeductions,gross);
    const takeHomeSalary = calTakeHomeSalary(gross , totalDeductions);
    const monthlyGross = calMonthlyGross(gross);
    const monthlyTakeHomeSalary = calMonthlyTakeHomeSalary(takeHomeSalary);

    const salaryBreak = {
        salaryComponents : {
            ctc : details.ctc,
            employerPF : details.employerPF,
            gratuity : details.gratuity,
            variablePay : variablePay,
        },
        deductions:{
            employeePF : details.employeePF,
            professionalTax : professionalTax,
            incomeTax : slabWiseTax,
            totalDeductions : totalDeductions
        },
        annual :{
            grossSalary : gross,
            takeHomeSalary: takeHomeSalary
        },
        monthly : {
            monthlyGross: monthlyGross,
            monthlytakeHomeSalary : monthlyTakeHomeSalary
        }
    };
 
 return salaryBreak;
}
