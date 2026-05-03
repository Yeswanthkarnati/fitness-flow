import React from 'react';
import { StatusBar } from 'react-native';
import { FlowProvider } from './src/store/FlowContext';
import FlowScreen from './src/screens/FlowScreen';
import { COLORS } from './src/utils/constants';

const App: React.FC = () => {
  return (
    <FlowProvider>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      <FlowScreen />
    </FlowProvider>
  );
};

export default App;
