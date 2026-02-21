import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import { styled } from 'nativewind';
import MasterCalculator from '../../components/MasterCalculator';
import { calculateEMI } from '../../utils/financeMath';
import useAppStore from '../../store/useAppStore';

const StyledScrollView = styled(ScrollView);

const PersonalLoanScreen = () => {
  const [results, setResults] = useState(null);
  const { selectedCurrency } = useAppStore();

  const fields = [
    { id: 'principal', label: 'Loan Amount', placeholder: 'e.g., 100000', symbol: selectedCurrency },
    { id: 'rate', label: 'Annual Interest Rate', placeholder: 'e.g., 10.5', symbol: '%' },
    { id: 'years', label: 'Loan Tenure (in years)', placeholder: 'e.g., 5', symbol: 'Yrs' },
  ];

  const handleCalculate = (formData) => {
    const p = parseFloat(formData.principal);
    const r = parseFloat(formData.rate);
    const y = parseFloat(formData.years);
    const calculatedResults = calculateEMI(p, r, y);
    setResults(calculatedResults);
  };

  return (
    <StyledScrollView className="flex-1 bg-background">
      <MasterCalculator
        title="Personal Loan EMI Calculator"
        fields={fields}
        onCalculate={handleCalculate}
        results={results}
      />
    </StyledScrollView>
  );
};

export default PersonalLoanScreen;
