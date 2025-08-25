import React from 'react';

interface State {
  count: number;
}

class ClickCounter extends React.Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0
    };
  }

  handleClick = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1
    }));
  };

  render() {
    return (
      <div>
        <p>{this.state.count}</p>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    );
  }
}

export default ClickCounter;
