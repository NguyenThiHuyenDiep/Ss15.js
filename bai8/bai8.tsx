import React, { Component } from "react";

interface CounterState {
  count: number;
}

export default class Counter extends Component<object, CounterState> {
  private timerID?: NodeJS.Timeout;
  constructor(props: object) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  componentDidMount() {
    this.timerID = setInterval(() => {
      this.setState((prevState) => ({
        count: prevState.count === 10 ? 0 : prevState.count + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerID) {
      clearInterval(this.timerID);
    }
  }

  render() {
    return (
      <div>
        <h2>Counter: {this.state.count}</h2>
      </div>
    );
  }
}