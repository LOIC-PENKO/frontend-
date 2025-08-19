import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import EnvironmentList from './components/EnvironmentList';
import EnvironmentForm from './components/EnvironmentForm';
import Visualizer from './components/Visualizer';

const App: React.FC = () => {
  return (
    <Router>
      <div>
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/environments" component={EnvironmentList} />
          <Route path="/create-environment" component={EnvironmentForm} />
          <Route path="/visualizer" component={Visualizer} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;