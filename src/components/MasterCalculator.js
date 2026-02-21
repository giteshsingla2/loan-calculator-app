import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Dimensions } from 'react-native';
import { styled } from 'nativewind';
import { PieChart } from 'react-native-chart-kit';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);

const screenWidth = Dimensions.get('window').width;

const MasterCalculator = ({ title, fields, onCalculate, results }) => {
  const [form, setForm] = useState({});

  const handleInputChange = (id, value) => {
    setForm((prevForm) => ({ ...prevForm, [id]: value }));
  };

  const chartConfig = {
    color: (opacity = 1) => `rgba(2, 71, 49, ${opacity})`,
  };

  return (
    <StyledView className="flex-1 bg-background p-5">
      <StyledText className="text-2xl font-bold text-primary mb-5">{title}</StyledText>
      
      <StyledView className="bg-card p-5 rounded-lg shadow-md">
        {fields.map((field) => (
          <StyledView key={field.id} className="mb-4">
            <StyledText className="text-text-secondary mb-1">{field.label}</StyledText>
            <StyledView className="flex-row items-center bg-gray-100 rounded-lg border border-gray-300 focus:border-primary">
              {field.symbol && <StyledText className="pl-3 text-text-secondary">{field.symbol}</StyledText>}
              <StyledTextInput
                className="flex-1 p-3 text-text-primary"
                placeholder={field.placeholder}
                keyboardType="numeric"
                onChangeText={(value) => handleInputChange(field.id, value)}
              />
            </StyledView>
          </StyledView>
        ))}
        <StyledTouchableOpacity
          className="bg-secondary p-4 rounded-lg mt-4"
          onPress={() => onCalculate(form)}
        >
          <StyledText className="text-center text-white font-bold text-lg">Calculate</StyledText>
        </StyledTouchableOpacity>
      </StyledView>

      {results && (
        <StyledView className="bg-card p-5 rounded-lg shadow-md mt-5">
          <StyledText className="text-lg text-text-secondary mb-2">Monthly EMI</StyledText>
          <StyledText className="text-4xl font-bold text-primary mb-4">{results.emi}</StyledText>
          
          <StyledView className="flex-row justify-between mb-2">
            <StyledText className="text-text-secondary">Total Interest</StyledText>
            <StyledText className="font-bold text-text-primary">{results.totalInterest}</StyledText>
          </StyledView>

          <StyledView className="flex-row justify-between mb-4">
            <StyledText className="text-text-secondary">Total Amount</StyledText>
            <StyledText className="font-bold text-text-primary">{results.totalAmount}</StyledText>
          </StyledView>

          <PieChart
            data={[
              { name: 'Principal', population: parseFloat(form.principal), color: '#024731', legendFontColor: '#7F7F7F', legendFontSize: 15 },
              { name: 'Interest', population: parseFloat(results.totalInterest), color: '#FFD700', legendFontColor: '#7F7F7F', legendFontSize: 15 },
            ]}
            width={screenWidth - 60}
            height={220}
            chartConfig={chartConfig}
            accessor={"population"}
            backgroundColor={"transparent"}
            paddingLeft={"15"}
            absolute
          />
        </StyledView>
      )}
    </StyledView>
  );
};

export default MasterCalculator;
