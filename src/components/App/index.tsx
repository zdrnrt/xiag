import React from 'react';
import logo from '../../logo.svg';
import './App.css';
import MainApp from '../MainApp';
import {
    useSelector,
} from 'react-redux';

function App() {
  // TODO: Всю папку App перенести на уровень выше
  // TODO: компонент App перенести в файл App.tsx
  // TODO: index.ts использовать только для обращения к компоненту App и его экспортам
  // TODO: Создать отдельный shared компонент layout 
  // TODO: Создать отдельные shared компоненты для блоков header и footer
  // TODO: Использовать строчный регистр для css селекторов 
  // TODO: Использовать типы данных из одной точки
    const todos = useSelector((state: {list: { todos: any[] }}) => state.list.todos);
  return (
      // туду лист для юзеров:
    <div className="App main">
      <header className="App-header">
        TODO list with users:
        {/* TODO: Удалять код или оставить комментарий с причинами скрытия */}
        {/*<img src={logo} className="App-logo" alt="logo" />*/}
      </header>
        {/* MAIN APP: */}
        <MainApp todos={todos}/>

        <footer className='App-footer'>
              <a
                href="https://example.org"
                target="_blank"
                className={"App-footer-link"}
              >
                All right reserved
              </a>
        </footer>
    </div>
  );
}

export default App;
