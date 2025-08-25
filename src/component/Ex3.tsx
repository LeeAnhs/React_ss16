import React from 'react';
import '../style/Ex3.css';

const ButtonDemo: React.FC = () => {
  return (
    <div className="button-demo-bg">
      <div className="button-demo-wrap">
        <button className="btn btn-primary">Primary</button>
        <button className="btn btn-secondary">Secondary</button>
        <button className="btn btn-success">Success</button>
        <button className="btn btn-warning">Warning</button>
        <button className="btn btn-danger">Danger</button>
        <button className="btn btn-info">Info</button>
        <button className="btn btn-light">Light</button>
        <button className="btn btn-dark">Dark</button>
        <button className="btn btn-link">Link</button>
      </div>
    </div>
  );
};

export default ButtonDemo;