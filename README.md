# EMI Calculator

**Created by Suma** · React JavaScript interview project

This responsive loan EMI calculator helps people estimate monthly repayments. Enter a loan amount, annual interest rate and repayment term to see the estimated EMI, total interest and total payment, with a visual repayment breakdown.

The repayment period can be entered in either years or months. The interface is an original design for this sample project and is not affiliated with a lender or financial-services company.

## Features

- Calculates monthly EMI, total interest and total repayment.
- Shows the principal and interest split in a chart.
- Supports repayment terms entered in years or months.
- Validates loan amount, interest rate and tenure, with clear error messages.
- Formats amounts in Indian rupees (INR).
- Responsive layout with separate Calculator, How it works and About pages.
- Keeps calculations in the browser; loan details are not sent to a server.

## Requirements

- Node.js 20.19 or newer, or 22.12 or newer.
- npm.

## Run locally

From the project folder, install dependencies and start the app:

```bash
npm install
npm start
```

The app opens at [http://localhost:8000](http://localhost:8000). To create a production build, run `npm run build`. To serve that build locally, run `npm run preview`.

## Project structure

JavaScript components and their CSS stylesheets are kept in separate folders. Pages follow the same pattern.

```text
src/
  components-js/       React component files
  components-styles/   Component CSS files
  context/             Shared calculator state, validation and EMI calculation
  pages-js/            Calculator, How it works and About page files
  pages-styles/        Page CSS files
  App.js               Page navigation and app layout
  App.css              Shared styles and responsive rules
  main.js              React DOM entry point
```

The app uses React with JavaScript (`.js`) and CSS; it does not use TypeScript.

## EMI formula

The calculator uses the standard reducing-balance formula:

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` is the principal loan amount.
- `r` is the monthly interest rate, calculated as annual rate ÷ 12 ÷ 100.
- `n` is the repayment period in months.
- Total interest = `(EMI × n) − P`.

The calculation uses the unrounded EMI; displayed rupee values are rounded to the nearest rupee.

## Publish this project on GitHub

Create a new, empty repository on GitHub, then run these commands from this project folder. Replace `YOUR_GITHUB_USERNAME` with your GitHub username and `YOUR_REPOSITORY_NAME` with the repository name you chose.

```bash
git init
git add .
git commit -m "Build EMI calculator"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```

After pushing, copy the repository link from GitHub to share your work. The project is not published until you complete these steps.

## Notes

Loan amount range: ₹10,000–₹10 crore. Annual interest rate: above 0% and up to 36%. Repayment period: 1–30 years or 1–360 months. This calculator provides a planning estimate; a lender determines the final rate, fees and repayment terms.
