const annualGross = document.querySelector(".annualGross");
const annualTakeHome = document.querySelector(".annualTakeHome");
const monthlyGross = document.querySelector(".monthlyGross");
const monthlyTakeHome = document.querySelector(".monthlyTakeHome");
const deductions = document.querySelector(".deductions");
const errorMessage = document.querySelector(".errorMessage");
const salaryResult = document.querySelector(".salaryResult");
const CTC = document.querySelector(".ctc");
const EmployerPF = document.querySelector(".employerPF");
const EmployeePF = document.querySelector(".employeePF");
const Gratuity = document.querySelector(".gratuity");
const VariablePay = document.querySelector(".variablePay");
const ProfessionalTax= document.querySelector(".professionalTax");
const IncomeTax = document.querySelector(".incomeTax");


export function displaySalaryResult(result){
        deductions.textContent = formatINR(result.deductions.totalDeductions);
        annualGross.textContent = formatINR(result.annual.grossSalary);
        annualTakeHome.textContent = formatINR(result.annual.takeHomeSalary);
        monthlyGross.textContent = formatINR(result.monthly.monthlyGross);
        monthlyTakeHome.textContent = formatINR(result.monthly.monthlytakeHomeSalary);
        CTC.textContent = formatINR(result.salaryComponents.ctc);
        EmployerPF.textContent = formatINR(result.salaryComponents.employerPF);
        EmployeePF.textContent = formatINR(result.deductions.employeePF);
        Gratuity.textContent = formatINR(result.salaryComponents.gratuity);
        VariablePay.textContent = formatINR(result.salaryComponents.variablePay);
        ProfessionalTax.textContent = formatINR(result.deductions.professionalTax);
        IncomeTax.textContent = formatINR(result.deductions.incomeTax);
        errorMessage.textContent = "";

        salaryResult.hidden = false;
};

function formatINR(amount) {
    
const formatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});

return formatter.format(amount);
};
export function displayError(err){
    salaryResult.hidden = true;
        errorMessage.textContent = err.message;
};