import React from 'react';
import ExampleMessages from './ExampleMessages';
import HowItWorks from './HowItWorks';

const SidePanel = ({ setMessage, modelTrained }) => {
  return (
    <div className="space-y-6">
      <ExampleMessages setMessage={setMessage} modelTrained={modelTrained} />
      <HowItWorks />
    </div>
  );
};

export default SidePanel;