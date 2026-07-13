/**
 * tax.js
 * دالة احتساب الضريبة السنوية على الدخل الخاضع للضريبة.
 *
 * آلية الاحتساب:
 *   سادساً: إضافة مبلغ ثابت (TAX_CONFIG.FIXED_AMOUNT_BEFORE_TAX) إلى الدخل
 *           الخاضع للضريبة بعد خصم جميع السماحات والخصومات القانونية.
 *   سابعاً: احتساب الضريبة السنوية بنسبة (TAX_CONFIG.ANNUAL_TAX_RATE) من
 *           المبلغ الناتج بعد الإضافة.
 *   ثامناً: تقسيم الضريبة السنوية على 12 شهراً لاستخراج الضريبة الشهرية
 *           المستقطعة.
 *
 * مثال:
 *   الدخل الخاضع للضريبة: 7,900,000 دينار
 *   + المبلغ الثابت:         70,000 دينار
 *   = المبلغ المعتمد:      7,970,000 دينار
 *   الضريبة السنوية = 7,970,000 × 15% = 1,195,500 دينار
 *   الضريبة الشهرية = 1,195,500 ÷ 12 = 99,625 دينار
 *
 * @param {number} taxableIncome - الدخل السنوي الخاضع للضريبة (بعد كل الخصومات)
 * @returns {{
 *   implemented: boolean,
 *   fixedAmount: number,
 *   adjustedTaxableIncome: number,
 *   taxRate: number,
 *   annualTax: number,
 *   monthlyTax: number
 * }}
 */
function calculateAnnualTax(taxableIncome) {
  const fixedAmount = TAX_CONFIG.FIXED_AMOUNT_BEFORE_TAX;
  const taxRate = TAX_CONFIG.ANNUAL_TAX_RATE;

  // سادساً: إضافة المبلغ الثابت إلى الدخل الخاضع للضريبة
  const adjustedTaxableIncome = taxableIncome + fixedAmount;

  // سابعاً: احتساب الضريبة السنوية
  const annualTax = adjustedTaxableIncome * taxRate;

  // ثامناً: احتساب الضريبة الشهرية
  const monthlyTax = annualTax / 12;

  return {
    implemented: true,
    fixedAmount,
    adjustedTaxableIncome,
    taxRate,
    annualTax,
    monthlyTax,
  };
}
