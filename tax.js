/**
 * tax.js
 * دالة احتساب الضريبة السنوية على الدخل الخاضع للضريبة.
 *
 * ⚠️ ملاحظة: معادلة الضريبة (الشرائح والنسب) لم تُسلَّم بعد.
 * هذا الملف مفصول عن باقي التطبيق عمداً حتى يسهل إضافة المعادلة
 * لاحقاً دون الحاجة لتعديل أي كود آخر في الموقع.
 *
 * عند توفر المعادلة الرسمية، عدّل فقط داخل دالة calculateAnnualTax
 * بإضافة الشرائح الضريبية (tax brackets) بهذا الشكل مثلاً:
 *
 *   const brackets = [
 *     { upTo: 5000000,  rate: 0.03 },
 *     { upTo: 10000000, rate: 0.05 },
 *     { upTo: Infinity, rate: 0.10 },
 *   ];
 *
 * @param {number} taxableIncome - الدخل السنوي الخاضع للضريبة (بعد كل الخصومات)
 * @returns {{ implemented: boolean, annualTax: number, monthlyTax: number }}
 */
function calculateAnnualTax(taxableIncome) {
  // TODO: استبدال هذا الجزء بمعادلة الضريبة الرسمية عند توفرها.
  const implemented = false;
  const annualTax = 0;

  return {
    implemented,
    annualTax,
    monthlyTax: annualTax / 12,
  };
}
