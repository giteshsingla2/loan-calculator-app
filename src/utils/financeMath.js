export const calculateEMI = (principal, rate, years) => {
  const r = rate / 12 / 100;
  const n = years * 12;

  if (principal <= 0 || rate <= 0 || years <= 0) {
    return { emi: 0, totalInterest: 0, totalAmount: 0 };
  }

  const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalAmount = emi * n;
  const totalInterest = totalAmount - principal;

  return {
    emi: emi.toFixed(2),
    totalInterest: totalInterest.toFixed(2),
    totalAmount: totalAmount.toFixed(2),
  };
};
