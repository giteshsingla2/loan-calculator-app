import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);

const CategoryCard = ({ icon, title, onPress }) => (
  <StyledTouchableOpacity
    onPress={onPress}
    className="bg-card rounded-lg p-4 items-center justify-center m-2 flex-1 aspect-square shadow-md"
  >
    {icon}
    <StyledText className="text-text-primary font-bold mt-2 text-center">{title}</StyledText>
  </StyledTouchableOpacity>
);

export default CategoryCard;
