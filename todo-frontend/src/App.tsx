import React from 'react';
import { Provider, defaultTheme } from '@adobe/react-spectrum';
import TodoApp from './components/TodoApp';

function App(): JSX.Element {
  return (
    <Provider theme={defaultTheme}>
      <TodoApp />
    </Provider>
  );
}

export default App;
