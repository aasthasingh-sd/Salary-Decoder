# Salary Decoder 💰

**Understand your salary. Decode your take-home pay.**

Salary Decoder is a web-based salary calculation tool that helps users understand how their Cost to Company (CTC) translates into actual take-home salary.

It breaks down salary components, accounts for deductions and estimates annual and monthly in-hand salary, making compensation structures easier to understand.


## ✨ Features

- **CTC Breakdown:** Calculate gross salary by accounting for employer PF, gratuity and variable pay.
- **Deduction Calculation:** Account for employee PF, professional tax and income tax.
- **Take-Home Salary:** Calculate estimated annual and monthly in-hand salary.
- **Input Validation:** Prevent invalid or inconsistent salary inputs.
- **Error Handling:** Handle calculation errors and display meaningful feedback.
- **Responsive Interface:** Designed to provide a usable experience across different screen sizes.
- **Accessible UI:** Includes keyboard accessibility, visible focus indicators and interactive button states.
- **INR Formatting:** Display salary values in Indian Rupee format for better readability.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and customization |
| JavaScript (ES6+) | Salary calculations and DOM interactions |
| Bootstrap 5 | Responsive UI and form components |
| Git & GitHub | Version control and project management |

## 📂 Project Structure

```text
Salary-Decoder/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── calculations.js
│   └── ui.js
│
└── README.md
```

*Adjust the folder structure above to match your actual repository.*

## ⚙️ How It Works

1. Enter your annual CTC.
2. Provide salary components such as employer PF, gratuity and variable pay.
3. Enter applicable deductions such as employee PF and professional tax.
4. Submit the form.
5. Salary Decoder processes the inputs and displays the estimated gross salary, total deductions and take-home salary.

### Calculation Overview

**Gross Salary**

Gross Salary = CTC − Employer PF − Gratuity − Variable Pay

**Annual Take-Home Salary**

Annual Take-Home = Gross Salary − Total Deductions

**Monthly Take-Home Salary**

Monthly Take-Home = Annual Take-Home ÷ 12

## 🧪 Validation & Testing

The application has been tested for:

- Normal salary calculations.
- Zero and optional input values.
- Invalid and negative inputs.
- Edge cases and boundary conditions.
- Deduction values exceeding gross salary.
- Correct annual and monthly salary calculations.
- Form validation and error handling.
- Keyboard navigation and focus visibility.
- Responsive layout and user interactions.

## ♿ Accessibility

Accessibility considerations include:

- Keyboard-friendly navigation.
- Visible focus indicators.
- Clear form labels.
- Interactive button states.
- Appropriate validation feedback.

## 💻 Getting Started

To run the project locally:

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd Salary-Decoder
```

**3. Run the application**

Open `index.html` in your browser.

No additional dependencies or build process are required if you're using the current vanilla JavaScript implementation.

## ⚠️ Disclaimer

Salary Decoder provides estimated salary calculations for informational purposes only.

Actual take-home salary may vary depending on company-specific salary structures, applicable tax rules, exemptions, benefits and individual circumstances.

Always verify calculations against your actual compensation structure and applicable tax regulations.

## 🔮 Future Improvements

Potential enhancements include:

- Support for multiple income-tax regimes and financial years.
- More detailed salary component breakdowns.
- Downloadable salary reports.
- Additional salary comparison tools.



*Built with a focus on clean code, modular JavaScript, validation and practical problem-solving.*